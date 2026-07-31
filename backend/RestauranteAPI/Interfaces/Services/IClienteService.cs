using RestauranteAPI.DTOs;

namespace RestauranteAPI.Interfaces.Services;

public interface IClienteService
{
    Task<ClienteDto?> GetByIdAsync(int id);
    Task<ClienteDto> CreateAsync(CreateClienteDto dto);
    Task<ClienteDto> GetOrCreateByEmailAsync(CreateClienteDto dto);
}
