using System.Data;
using System.Text.Json;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;
using RestauranteAPI.DTOs;
using RestauranteAPI.Interfaces.Services;

namespace RestauranteAPI.Services;

public class SemanticSearchService : ISemanticSearchService
{
    private readonly IHttpClientFactory _httpClientFactory;
    private readonly IConfiguration _configuration;
    private readonly ILogger<SemanticSearchService> _logger;
    private readonly string _connectionString;
    private readonly string _ollamaModel;

    public SemanticSearchService(
        IHttpClientFactory httpClientFactory,
        IConfiguration configuration,
        ILogger<SemanticSearchService> logger)
    {
        _httpClientFactory = httpClientFactory;
        _configuration = configuration;
        _logger = logger;
        _connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("Connection string no configurada.");
        _ollamaModel = configuration["OllamaModel"] ?? "nomic-embed-text";
    }

    public async Task<SemanticSearchResponseDto> SearchAsync(SemanticSearchRequestDto request)
    {
        _logger.LogInformation("Búsqueda semántica iniciada: '{Texto}'", request.Texto);

        var embedding = await GenerateEmbeddingAsync(request.Texto);
        if (embedding is null)
        {
            _logger.LogWarning("No se pudo generar embedding para: '{Texto}'", request.Texto);
            return new SemanticSearchResponseDto
            {
                TextoBuscado = request.Texto,
                Platos = Enumerable.Empty<SemanticSearchResultDto>(),
                Vinos = Enumerable.Empty<SemanticSearchResultDto>(),
                TotalResultados = 0
            };
        }

        var embeddingStr = FormatEmbedding(embedding);
        var platos = new List<SemanticSearchResultDto>();
        var vinos = new List<SemanticSearchResultDto>();

        var buscarPlatos = request.Tipo is null || request.Tipo.Equals("platos", StringComparison.OrdinalIgnoreCase);
        var buscarVinos = request.Tipo is null || request.Tipo.Equals("vinos", StringComparison.OrdinalIgnoreCase);

        if (buscarPlatos)
            platos = await SearchPlatosRawAsync(embeddingStr, request.TopK);

        if (buscarVinos)
            vinos = await SearchVinosRawAsync(embeddingStr, request.TopK);

        return new SemanticSearchResponseDto
        {
            TextoBuscado = request.Texto,
            Platos = platos,
            Vinos = vinos,
            TotalResultados = platos.Count + vinos.Count
        };
    }

    public async Task<IEnumerable<VinoSimilarDto>> GetSimilarVinosForPlatoAsync(int platoId, int topK = 3)
    {
        var sql = @"
            WITH PlatoEmb AS (
                SELECT Embedding
                FROM Platos
                WHERE Id = @platoId AND Embedding IS NOT NULL
            ),
            RankedVinos AS (
                SELECT
                    v.Id,
                    v.Nombre,
                    v.Tipo,
                    v.Bodega,
                    v.Precio,
                    v.ImagenUrl,
                    CAST(VECTOR_DISTANCE('cosine', v.Embedding, pe.Embedding) AS FLOAT) AS Score
                FROM Vinos v
                CROSS JOIN PlatoEmb pe
                WHERE v.Embedding IS NOT NULL AND v.Disponible = 1
            )
            SELECT TOP (@topK) *
            FROM RankedVinos
            ORDER BY Score ASC";

        var results = new List<VinoSimilarDto>();

        try
        {
            await using var connection = new SqlConnection(_connectionString);
            await connection.OpenAsync();

            await using var command = new SqlCommand(sql, connection);
            command.Parameters.Add(new SqlParameter("@platoId", SqlDbType.Int) { Value = platoId });
            command.Parameters.Add(new SqlParameter("@topK", SqlDbType.Int) { Value = topK });

            await using var reader = await command.ExecuteReaderAsync();
            while (await reader.ReadAsync())
            {
                results.Add(new VinoSimilarDto(
                    reader.GetInt32(reader.GetOrdinal("Id")),
                    reader.GetString(reader.GetOrdinal("Nombre")),
                    reader.GetString(reader.GetOrdinal("Tipo")),
                    reader.GetString(reader.GetOrdinal("Bodega")),
                    reader.GetDecimal(reader.GetOrdinal("Precio")),
                    reader.IsDBNull(reader.GetOrdinal("ImagenUrl")) ? null : reader.GetString(reader.GetOrdinal("ImagenUrl")),
                    reader.GetDouble(reader.GetOrdinal("Score"))
                ));
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al buscar vinos similares para plato {PlatoId}", platoId);

        }

        return results;
    }

    public async Task<float[]?> GenerateEmbeddingAsync(string text)
    {
        try
        {
            var client = _httpClientFactory.CreateClient("Ollama");

            var payload = new
            {
                model = _ollamaModel,
                prompt = text
            };

            var json = JsonSerializer.Serialize(payload);
            var content = new StringContent(json, System.Text.Encoding.UTF8, "application/json");

            var response = await client.PostAsync("/api/embeddings", content);
            response.EnsureSuccessStatusCode();

            var responseBody = await response.Content.ReadAsStringAsync();
            using var doc = JsonDocument.Parse(responseBody);

            if (!doc.RootElement.TryGetProperty("embedding", out var embeddingElement))
            {
                _logger.LogWarning("Respuesta de Ollama sin campo 'embedding'");
                return null;
            }

            var embedding = embeddingElement.EnumerateArray()
                .Select(e => e.GetSingle())
                .ToArray();

            if (embedding.Length != 768)
            {
                _logger.LogWarning("Embedding con dimensión incorrecta: {Dim}", embedding.Length);
                return null;
            }

            return embedding;
        }
        catch (HttpRequestException ex)
        {
            _logger.LogError(ex, "Error HTTP al llamar a Ollama");
            return null;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error inesperado generando embedding");
            return null;
        }
    }

    private async Task<List<SemanticSearchResultDto>> SearchPlatosRawAsync(string embeddingStr, int topK)
    {
        var sql = @"
            WITH RankedPlatos AS (
                SELECT
                    p.Id,
                    p.Nombre,
                    p.Descripcion,
                    p.Precio,
                    p.ImagenUrl,
                    c.Nombre AS Categoria,
                    CAST(VECTOR_DISTANCE('cosine', p.Embedding, CAST(@embedding AS VECTOR(768))) AS FLOAT) AS Score
                FROM Platos p
                INNER JOIN Categorias c ON p.CategoriaId = c.Id
                WHERE p.Embedding IS NOT NULL AND p.Disponible = 1
            )
            SELECT TOP (@topK) *
            FROM RankedPlatos
            ORDER BY Score ASC";

        return await ExecuteVectorSearchAsync(sql, embeddingStr, topK, "Plato");
    }

    private async Task<List<SemanticSearchResultDto>> SearchVinosRawAsync(string embeddingStr, int topK)
    {
        var sql = @"
            WITH RankedVinos AS (
                SELECT
                    v.Id,
                    v.Nombre,
                    v.Descripcion,
                    v.Precio,
                    v.ImagenUrl,
                    v.Tipo AS Categoria,
                    CAST(VECTOR_DISTANCE('cosine', v.Embedding, CAST(@embedding AS VECTOR(768))) AS FLOAT) AS Score
                FROM Vinos v
                WHERE v.Embedding IS NOT NULL AND v.Disponible = 1
            )
            SELECT TOP (@topK) *
            FROM RankedVinos
            ORDER BY Score ASC";

        return await ExecuteVectorSearchAsync(sql, embeddingStr, topK, "Vino");
    }

    private async Task<List<SemanticSearchResultDto>> ExecuteVectorSearchAsync(
        string sql, string embeddingStr, int topK, string tipo)
    {
        var results = new List<SemanticSearchResultDto>();

        try
        {
            await using var connection = new SqlConnection(_connectionString);
            await connection.OpenAsync();

            await using var command = new SqlCommand(sql, connection);
            command.CommandTimeout = 60;

            command.Parameters.Add(new SqlParameter("@embedding", SqlDbType.NVarChar, -1)
            {
                Value = embeddingStr
            });
            command.Parameters.Add(new SqlParameter("@topK", SqlDbType.Int)
            {
                Value = topK
            });

            await using var reader = await command.ExecuteReaderAsync();
            while (await reader.ReadAsync())
            {
                results.Add(new SemanticSearchResultDto(
                    reader.GetInt32(reader.GetOrdinal("Id")),
                    reader.GetString(reader.GetOrdinal("Nombre")),
                    reader.GetString(reader.GetOrdinal("Descripcion")),
                    reader.GetDecimal(reader.GetOrdinal("Precio")),
                    reader.IsDBNull(reader.GetOrdinal("ImagenUrl")) ? null : reader.GetString(reader.GetOrdinal("ImagenUrl")),
                    reader.GetString(reader.GetOrdinal("Categoria")),
                    reader.GetDouble(reader.GetOrdinal("Score")),
                    tipo
                ));
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error ejecutando búsqueda vectorial para tipo {Tipo}", tipo);
        }

        return results;
    }

    private static string FormatEmbedding(float[] embedding)
    {
        return $"[{string.Join(",", embedding.Select(f => f.ToString("G", System.Globalization.CultureInfo.InvariantCulture)))}]";
    }
}
