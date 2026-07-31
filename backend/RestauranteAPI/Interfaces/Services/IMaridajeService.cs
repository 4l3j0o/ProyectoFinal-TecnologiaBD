using RestauranteAPI.DTOs;

namespace RestauranteAPI.Interfaces.Services;

public interface IMaridajeService
{
    Task<IEnumerable<MaridajeDto>> GetByPlatoIdAsync(int platoId);
}
