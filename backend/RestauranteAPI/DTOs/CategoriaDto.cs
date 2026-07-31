namespace RestauranteAPI.DTOs;

public record CategoriaDto(
    int Id,
    string Nombre,
    string? Descripcion,
    int TotalPlatos
);
