using RestauranteAPI.DTOs;

namespace RestauranteAPI.Interfaces.Services;

public interface IPedidoService
{
    Task<PedidoDto> CreateAsync(CreatePedidoDto dto);
    Task<PedidoDto?> GetByIdAsync(int id);
}
