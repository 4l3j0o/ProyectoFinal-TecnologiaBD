using Microsoft.EntityFrameworkCore;
using RestauranteAPI.Configurations;
using RestauranteAPI.Entities;
using RestauranteAPI.Interfaces.Repositories;

namespace RestauranteAPI.Repositories;

public class MaridajeRepository : IMaridajeRepository
{
    private readonly RestauranteDbContext _context;

    public MaridajeRepository(RestauranteDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Maridaje>> GetByPlatoIdAsync(int platoId)
    {
        return await _context.Maridajes
            .Include(m => m.Plato)
            .Include(m => m.Vino)
            .Where(m => m.PlatoId == platoId)
            .AsNoTracking()
            .OrderByDescending(m => m.Puntuacion)
            .ToListAsync();
    }
}
