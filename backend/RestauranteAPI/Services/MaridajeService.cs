using AutoMapper;
using RestauranteAPI.DTOs;
using RestauranteAPI.Interfaces.Repositories;
using RestauranteAPI.Interfaces.Services;

namespace RestauranteAPI.Services;

public class MaridajeService : IMaridajeService
{
    private readonly IMaridajeRepository _maridajeRepo;
    private readonly IMapper _mapper;

    public MaridajeService(IMaridajeRepository maridajeRepo, IMapper mapper)
    {
        _maridajeRepo = maridajeRepo;
        _mapper = mapper;
    }

    public async Task<IEnumerable<MaridajeDto>> GetByPlatoIdAsync(int platoId)
    {
        var maridajes = await _maridajeRepo.GetByPlatoIdAsync(platoId);
        return _mapper.Map<IEnumerable<MaridajeDto>>(maridajes);
    }
}
