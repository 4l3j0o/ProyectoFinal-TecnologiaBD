using AutoMapper;
using RestauranteAPI.DTOs;
using RestauranteAPI.Helpers;
using RestauranteAPI.Interfaces.Repositories;
using RestauranteAPI.Interfaces.Services;

namespace RestauranteAPI.Services;

public class VinoService : IVinoService
{
    private readonly IVinoRepository _vinoRepo;
    private readonly IMapper _mapper;

    public VinoService(IVinoRepository vinoRepo, IMapper mapper)
    {
        _vinoRepo = vinoRepo;
        _mapper = mapper;
    }

    public async Task<PagedApiResponse<VinoListDto>> GetPagedAsync(VinoFiltrosDto filtros)
    {
        var (items, total) = await _vinoRepo.GetPagedAsync(filtros);
        var dtos = _mapper.Map<IEnumerable<VinoListDto>>(items);
        return PagedApiResponse<VinoListDto>.Ok(dtos, total, filtros.Pagina, filtros.TamanioPagina);
    }

    public async Task<VinoDetalleDto?> GetByIdAsync(int id)
    {
        var vino = await _vinoRepo.GetByIdAsync(id);
        return vino is null ? null : _mapper.Map<VinoDetalleDto>(vino);
    }

    public async Task<IEnumerable<VinoListDto>> GetDestacadosAsync(int cantidad = 4)
    {
        var vinos = await _vinoRepo.GetDestacadosAsync(cantidad);
        return _mapper.Map<IEnumerable<VinoListDto>>(vinos);
    }

    public async Task<IEnumerable<string>> GetTiposAsync()
        => await _vinoRepo.GetTiposAsync();

    public async Task<IEnumerable<string>> GetBodegasAsync()
        => await _vinoRepo.GetBodegasAsync();
}
