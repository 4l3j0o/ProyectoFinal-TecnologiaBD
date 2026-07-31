using RestauranteAPI.DTOs;
using RestauranteAPI.Helpers;

namespace RestauranteAPI.Interfaces.Services;

public interface IPlatoService
{
    Task<PagedApiResponse<PlatoListDto>> GetPagedAsync(PlatoFiltrosDto filtros);
    Task<PlatoDetalleDto?> GetByIdAsync(int id);
    Task<IEnumerable<PlatoListDto>> GetDestacadosAsync(int cantidad = 6);
}
