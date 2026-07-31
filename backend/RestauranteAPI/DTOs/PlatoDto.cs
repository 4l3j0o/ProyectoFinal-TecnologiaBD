namespace RestauranteAPI.DTOs;

public class PlatoFiltrosDto
{
    public int? CategoriaId { get; set; }
    public bool? EsVegetariano { get; set; }
    public bool? EsVegano { get; set; }
    public bool? Picante { get; set; }
    public bool? Disponible { get; set; }
    public decimal? PrecioMin { get; set; }
    public decimal? PrecioMax { get; set; }
    public string? Busqueda { get; set; }
    public string? OrdenarPor { get; set; }
    public int Pagina { get; set; } = 1;
    public int TamanioPagina { get; set; } = 12;
}

public record PlatoListDto(
    int Id,
    string Nombre,
    string Descripcion,
    decimal Precio,
    bool EsVegetariano,
    bool EsVegano,
    bool Picante,
    bool Disponible,
    string? ImagenUrl,
    string Categoria,
    int CategoriaId
);

public record IngredienteDto(
    int Id,
    string Nombre
);

public record PlatoDetalleDto(
    int Id,
    string Nombre,
    string Descripcion,
    decimal Precio,
    bool EsVegetariano,
    bool EsVegano,
    bool Picante,
    bool Disponible,
    string? ImagenUrl,
    DateTime FechaCreacion,
    CategoriaDto Categoria,
    IEnumerable<IngredienteDto> Ingredientes,
    IEnumerable<MaridajeVinoDto> MaridajesSommelier,
    IEnumerable<VinoSimilarDto> MaridajesSemanticos
);
