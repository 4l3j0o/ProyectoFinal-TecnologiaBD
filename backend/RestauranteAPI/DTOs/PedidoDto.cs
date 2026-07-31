namespace RestauranteAPI.DTOs;

public class CreatePedidoDto
{
    public int ClienteId { get; set; }
    public List<CreatePedidoDetalleDto> Detalles { get; set; } = new();
}

public class CreatePedidoDetalleDto
{
    public int? PlatoId { get; set; }
    public int? VinoId { get; set; }
    public int Cantidad { get; set; }
}

public record PedidoDto(
    int Id,
    int ClienteId,
    string ClienteNombre,
    string ClienteEmail,
    DateTime Fecha,
    string Estado,
    decimal Total,
    IEnumerable<PedidoDetalleDto> Detalles
);

public record PedidoDetalleDto(
    int Id,
    int? PlatoId,
    string? PlatoNombre,
    int? VinoId,
    string? VinoNombre,
    int Cantidad,
    decimal PrecioUnitario,
    decimal Subtotal
);
