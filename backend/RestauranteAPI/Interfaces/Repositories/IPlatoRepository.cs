using RestauranteAPI.DTOs;
using RestauranteAPI.Entities;

namespace RestauranteAPI.Interfaces.Repositories;

public interface IPlatoRepository
{
    Task<(IEnumerable<Plato> Items, int Total)> GetPagedAsync(PlatoFiltrosDto filtros);
    Task<Plato?> GetByIdWithDetailsAsync(int id);
    Task<IEnumerable<Plato>> GetDestacadosAsync(int cantidad = 6);
    Task<bool> ExistsAsync(int id);
    Task<bool> EsDisponibleAsync(int id);
    Task<decimal> GetPrecioAsync(int id);
}
