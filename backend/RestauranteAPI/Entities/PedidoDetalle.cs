namespace RestauranteAPI.Entities;

public class PedidoDetalle
{
    public int Id { get; set; }
    public int PedidoId { get; set; }
    public int? PlatoId { get; set; }
    public int? VinoId { get; set; }
    public int Cantidad { get; set; }
    public decimal PrecioUnitario { get; set; }

    public Pedido Pedido { get; set; } = null!;
    public Plato? Plato { get; set; }
    public Vino? Vino { get; set; }
}
