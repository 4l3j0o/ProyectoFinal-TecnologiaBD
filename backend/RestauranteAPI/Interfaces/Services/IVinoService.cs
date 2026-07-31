using RestauranteAPI.DTOs;
using RestauranteAPI.Helpers;

namespace RestauranteAPI.Interfaces.Services;

public interface IVinoService
{
    Task<PagedApiResponse<VinoListDto>> GetPagedAsync(VinoFiltrosDto filtros);
    Task<VinoDetalleDto?> GetByIdAsync(int id);
    Task<IEnumerable<VinoListDto>> GetDestacadosAsync(int cantidad = 4);
    Task<IEnumerable<string>> GetTiposAsync();
    Task<IEnumerable<string>> GetBodegasAsync();
}
