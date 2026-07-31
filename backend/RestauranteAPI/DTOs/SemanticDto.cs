namespace RestauranteAPI.DTOs;

public class SemanticSearchRequestDto
{
    public string Texto { get; set; } = string.Empty;
    public int TopK { get; set; } = 5;
    public string? Tipo { get; set; }
}

public record SemanticSearchResultDto(
    int Id,
    string Nombre,
    string Descripcion,
    decimal Precio,
    string? ImagenUrl,
    string Categoria,
    double Score,
    string Tipo
);

public class SemanticSearchResponseDto
{
    public string TextoBuscado { get; set; } = string.Empty;
    public IEnumerable<SemanticSearchResultDto> Platos { get; set; } = Enumerable.Empty<SemanticSearchResultDto>();
    public IEnumerable<SemanticSearchResultDto> Vinos { get; set; } = Enumerable.Empty<SemanticSearchResultDto>();
    public int TotalResultados { get; set; }
}
