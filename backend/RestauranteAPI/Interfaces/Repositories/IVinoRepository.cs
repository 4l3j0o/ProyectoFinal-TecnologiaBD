using RestauranteAPI.DTOs;
using RestauranteAPI.Entities;

namespace RestauranteAPI.Interfaces.Repositories;

public interface IVinoRepository
{
    Task<(IEnumerable<Vino> Items, int Total)> GetPagedAsync(VinoFiltrosDto filtros);
    Task<Vino?> GetByIdAsync(int id);
    Task<IEnumerable<Vino>> GetDestacadosAsync(int cantidad = 4);
    Task<IEnumerable<string>> GetTiposAsync();
    Task<IEnumerable<string>> GetBodegasAsync();
    Task<bool> ExistsAsync(int id);
    Task<bool> EsDisponibleAsync(int id);
    Task<decimal> GetPrecioAsync(int id);
}
