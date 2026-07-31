namespace RestauranteAPI.DTOs;

public record MaridajeDto(
    int Id,
    int PlatoId,
    string PlatoNombre,
    int VinoId,
    string VinoNombre,
    string VinoTipo,
    string VinoBodega,
    int? VinoAnio,
    decimal VinoPrecio,
    string? VinoImagenUrl,
    decimal? Puntuacion,
    string? Origen
);
