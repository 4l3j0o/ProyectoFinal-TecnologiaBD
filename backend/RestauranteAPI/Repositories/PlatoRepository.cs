using Microsoft.EntityFrameworkCore;
using RestauranteAPI.Configurations;
using RestauranteAPI.DTOs;
using RestauranteAPI.Entities;
using RestauranteAPI.Interfaces.Repositories;

namespace RestauranteAPI.Repositories;

public class PlatoRepository : IPlatoRepository
{
    private readonly RestauranteDbContext _context;

    public PlatoRepository(RestauranteDbContext context)
    {
        _context = context;
    }

    public async Task<(IEnumerable<Plato> Items, int Total)> GetPagedAsync(PlatoFiltrosDto filtros)
    {
        var query = _context.Platos
            .Include(p => p.Categoria)
            .AsNoTracking()
            .AsQueryable();

        if (filtros.CategoriaId.HasValue)
            query = query.Where(p => p.CategoriaId == filtros.CategoriaId.Value);

        if (filtros.EsVegetariano.HasValue)
            query = query.Where(p => p.EsVegetariano == filtros.EsVegetariano.Value);

        if (filtros.EsVegano.HasValue)
            query = query.Where(p => p.EsVegano == filtros.EsVegano.Value);

        if (filtros.Picante.HasValue)
            query = query.Where(p => p.Picante == filtros.Picante.Value);

        if (filtros.Disponible.HasValue)
            query = query.Where(p => p.Disponible == filtros.Disponible.Value);

        if (filtros.PrecioMin.HasValue)
            query = query.Where(p => p.Precio >= filtros.PrecioMin.Value);

        if (filtros.PrecioMax.HasValue)
            query = query.Where(p => p.Precio <= filtros.PrecioMax.Value);

        if (!string.IsNullOrWhiteSpace(filtros.Busqueda))
        {
            var busqueda = filtros.Busqueda.Trim().ToLower();
            query = query.Where(p =>
                p.Nombre.ToLower().Contains(busqueda) ||
                p.Descripcion.ToLower().Contains(busqueda));
        }

        query = filtros.OrdenarPor switch
        {
            "precio_asc" => query.OrderBy(p => p.Precio),
            "precio_desc" => query.OrderByDescending(p => p.Precio),
            "nombre" => query.OrderBy(p => p.Nombre),
            _ => query.OrderBy(p => p.Nombre)
        };

        var total = await query.CountAsync();

        var items = await query
            .Skip((filtros.Pagina - 1) * filtros.TamanioPagina)
            .Take(filtros.TamanioPagina)
            .ToListAsync();

        return (items, total);
    }

    public async Task<Plato?> GetByIdWithDetailsAsync(int id)
    {
        return await _context.Platos
            .Include(p => p.Categoria)
            .Include(p => p.PlatoIngredientes)
                .ThenInclude(pi => pi.Ingrediente)
            .Include(p => p.Maridajes)
                .ThenInclude(m => m.Vino)
            .AsNoTracking()
            .FirstOrDefaultAsync(p => p.Id == id);
    }

    public async Task<IEnumerable<Plato>> GetDestacadosAsync(int cantidad = 6)
    {
        return await _context.Platos
            .Include(p => p.Categoria)
            .Where(p => p.Disponible)
            .AsNoTracking()
            .OrderBy(p => p.FechaCreacion)
            .Take(cantidad)
            .ToListAsync();
    }

    public async Task<bool> ExistsAsync(int id)
        => await _context.Platos.AnyAsync(p => p.Id == id);

    public async Task<bool> EsDisponibleAsync(int id)
        => await _context.Platos.AnyAsync(p => p.Id == id && p.Disponible);

    public async Task<decimal> GetPrecioAsync(int id)
        => await _context.Platos
            .Where(p => p.Id == id)
            .Select(p => p.Precio)
            .FirstOrDefaultAsync();
}
