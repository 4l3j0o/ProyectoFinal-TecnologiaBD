using RestauranteAPI.DTOs;

namespace RestauranteAPI.Interfaces.Services;

public interface ICategoriaService
{
    Task<IEnumerable<CategoriaDto>> GetAllAsync();
    Task<CategoriaDto?> GetByIdAsync(int id);
}
