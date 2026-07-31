namespace RestauranteAPI.DTOs;

public class CreateClienteDto
{
    public string Nombre { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
}

public record ClienteDto(
    int Id,
    string Nombre,
    string Email,
    DateTime FechaRegistro
);
