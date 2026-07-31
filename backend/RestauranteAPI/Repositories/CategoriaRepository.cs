using Microsoft.EntityFrameworkCore;
using RestauranteAPI.Configurations;
using RestauranteAPI.Entities;
using RestauranteAPI.Interfaces.Repositories;

namespace RestauranteAPI.Repositories;

public class CategoriaRepository : ICategoriaRepository
{
    private readonly RestauranteDbContext _context;

    public CategoriaRepository(RestauranteDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Categoria>> GetAllAsync()
    {
        return await _context.Categorias
            .Include(c => c.Platos)
            .AsNoTracking()
            .OrderBy(c => c.Nombre)
            .ToListAsync();
    }

    public async Task<Categoria?> GetByIdAsync(int id)
    {
        return await _context.Categorias
            .Include(c => c.Platos)
            .AsNoTracking()
            .FirstOrDefaultAsync(c => c.Id == id);
    }
}
