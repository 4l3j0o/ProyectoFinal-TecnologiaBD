using RestauranteAPI.Entities;

namespace RestauranteAPI.Interfaces.Repositories;

public interface IPedidoRepository
{
    Task<Pedido?> GetByIdWithDetailsAsync(int id);
    Task<Pedido> CreateAsync(Pedido pedido);
}
