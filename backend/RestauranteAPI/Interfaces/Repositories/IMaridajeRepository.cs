using RestauranteAPI.Entities;

namespace RestauranteAPI.Interfaces.Repositories;

public interface IMaridajeRepository
{
    Task<IEnumerable<Maridaje>> GetByPlatoIdAsync(int platoId);
}
