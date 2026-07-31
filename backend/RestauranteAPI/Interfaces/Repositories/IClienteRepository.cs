using RestauranteAPI.Entities;

namespace RestauranteAPI.Interfaces.Repositories;

public interface IClienteRepository
{
    Task<Cliente?> GetByIdAsync(int id);
    Task<Cliente?> GetByEmailAsync(string email);
    Task<Cliente> CreateAsync(Cliente cliente);
    Task<bool> ExistsAsync(int id);
}
