using AutoMapper;
using RestauranteAPI.DTOs;
using RestauranteAPI.Helpers;
using RestauranteAPI.Interfaces.Repositories;
using RestauranteAPI.Interfaces.Services;

namespace RestauranteAPI.Services;

public class PlatoService : IPlatoService
{
    private readonly IPlatoRepository _platoRepo;
    private readonly ISemanticSearchService _semanticService;
    private readonly IMapper _mapper;

    public PlatoService(
        IPlatoRepository platoRepo,
        ISemanticSearchService semanticService,
        IMapper mapper)
    {
        _platoRepo = platoRepo;
        _semanticService = semanticService;
        _mapper = mapper;
    }

    public async Task<PagedApiResponse<PlatoListDto>> GetPagedAsync(PlatoFiltrosDto filtros)
    {
        var (items, total) = await _platoRepo.GetPagedAsync(filtros);
        var dtos = _mapper.Map<IEnumerable<PlatoListDto>>(items);
        return PagedApiResponse<PlatoListDto>.Ok(dtos, total, filtros.Pagina, filtros.TamanioPagina);
    }

    public async Task<PlatoDetalleDto?> GetByIdAsync(int id)
    {
        var plato = await _platoRepo.GetByIdWithDetailsAsync(id);
        if (plato is null) return null;

        var dto = _mapper.Map<PlatoDetalleDto>(plato);

        var vinosSimilares = await _semanticService.GetSimilarVinosForPlatoAsync(id, topK: 3);

        return dto with { MaridajesSemanticos = vinosSimilares };
    }

    public async Task<IEnumerable<PlatoListDto>> GetDestacadosAsync(int cantidad = 6)
    {
        var platos = await _platoRepo.GetDestacadosAsync(cantidad);
        return _mapper.Map<IEnumerable<PlatoListDto>>(platos);
    }
}
