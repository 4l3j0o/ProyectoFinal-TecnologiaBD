using AutoMapper;
using RestauranteAPI.DTOs;
using RestauranteAPI.Interfaces.Repositories;
using RestauranteAPI.Interfaces.Services;

namespace RestauranteAPI.Services;

public class CategoriaService : ICategoriaService
{
    private readonly ICategoriaRepository _categoriaRepo;
    private readonly IMapper _mapper;

    public CategoriaService(ICategoriaRepository categoriaRepo, IMapper mapper)
    {
        _categoriaRepo = categoriaRepo;
        _mapper = mapper;
    }

    public async Task<IEnumerable<CategoriaDto>> GetAllAsync()
    {
        var categorias = await _categoriaRepo.GetAllAsync();
        return _mapper.Map<IEnumerable<CategoriaDto>>(categorias);
    }

    public async Task<CategoriaDto?> GetByIdAsync(int id)
    {
        var categoria = await _categoriaRepo.GetByIdAsync(id);
        return categoria is null ? null : _mapper.Map<CategoriaDto>(categoria);
    }
}
