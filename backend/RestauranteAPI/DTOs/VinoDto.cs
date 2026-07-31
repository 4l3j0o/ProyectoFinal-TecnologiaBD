namespace RestauranteAPI.DTOs;

public class VinoFiltrosDto
{
    public string? Tipo { get; set; }
    public string? Bodega { get; set; }
    public decimal? PrecioMin { get; set; }
    public decimal? PrecioMax { get; set; }
    public bool? Disponible { get; set; }
    public string? Busqueda { get; set; }
    public string? OrdenarPor { get; set; }
    public int Pagina { get; set; } = 1;
    public int TamanioPagina { get; set; } = 12;
}

public record VinoListDto(
    int Id,
    string Nombre,
    string Tipo,
    string Bodega,
    int? Anio,
    string Descripcion,
    decimal Precio,
    bool Disponible,
    string? ImagenUrl
);

public record VinoDetalleDto(
    int Id,
    string Nombre,
    string Tipo,
    string Bodega,
    int? Anio,
    string Descripcion,
    decimal Precio,
    bool Disponible,
    string? ImagenUrl,
    DateTime FechaCreacion
);

public record MaridajeVinoDto(
    int VinoId,
    string Nombre,
    string Tipo,
    string Bodega,
    int? Anio,
    decimal Precio,
    string? ImagenUrl,
    decimal? Puntuacion,
    string? Origen
);

public record VinoSimilarDto(
    int Id,
    string Nombre,
    string Tipo,
    string Bodega,
    decimal Precio,
    string? ImagenUrl,
    double Score
);
