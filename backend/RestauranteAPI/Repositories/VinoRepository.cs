using Microsoft.EntityFrameworkCore;
using RestauranteAPI.Configurations;
using RestauranteAPI.DTOs;
using RestauranteAPI.Entities;
using RestauranteAPI.Interfaces.Repositories;

namespace RestauranteAPI.Repositories;

public class VinoRepository : IVinoRepository
{
    private readonly RestauranteDbContext _context;

    public VinoRepository(RestauranteDbContext context)
    {
        _context = context;
    }

    public async Task<(IEnumerable<Vino> Items, int Total)> GetPagedAsync(VinoFiltrosDto filtros)
    {
        var query = _context.Vinos
            .AsNoTracking()
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(filtros.Tipo))
            query = query.Where(v => v.Tipo == filtros.Tipo);

        if (!string.IsNullOrWhiteSpace(filtros.Bodega))
            query = query.Where(v => v.Bodega.Contains(filtros.Bodega));

        if (filtros.PrecioMin.HasValue)
            query = query.Where(v => v.Precio >= filtros.PrecioMin.Value);

        if (filtros.PrecioMax.HasValue)
            query = query.Where(v => v.Precio <= filtros.PrecioMax.Value);

        if (filtros.Disponible.HasValue)
            query = query.Where(v => v.Disponible == filtros.Disponible.Value);

        if (!string.IsNullOrWhiteSpace(filtros.Busqueda))
        {
            var busqueda = filtros.Busqueda.Trim().ToLower();
            query = query.Where(v =>
                v.Nombre.ToLower().Contains(busqueda) ||
                v.Descripcion.ToLower().Contains(busqueda) ||
                v.Bodega.ToLower().Contains(busqueda));
        }

        query = filtros.OrdenarPor switch
        {
            "precio_asc" => query.OrderBy(v => v.Precio),
            "precio_desc" => query.OrderByDescending(v => v.Precio),
            "anio_desc" => query.OrderByDescending(v => v.Anio),
            "nombre" => query.OrderBy(v => v.Nombre),
            _ => query.OrderBy(v => v.Nombre)
        };

        var total = await query.CountAsync();

        var items = await query
            .Skip((filtros.Pagina - 1) * filtros.TamanioPagina)
            .Take(filtros.TamanioPagina)
            .ToListAsync();

        return (items, total);
    }

    public async Task<Vino?> GetByIdAsync(int id)
    {
        return await _context.Vinos
            .AsNoTracking()
            .FirstOrDefaultAsync(v => v.Id == id);
    }

    public async Task<IEnumerable<Vino>> GetDestacadosAsync(int cantidad = 4)
    {
        return await _context.Vinos
            .Where(v => v.Disponible)
            .AsNoTracking()
            .OrderBy(v => v.FechaCreacion)
            .Take(cantidad)
            .ToListAsync();
    }

    public async Task<IEnumerable<string>> GetTiposAsync()
    {
        return await _context.Vinos
            .Select(v => v.Tipo)
            .Distinct()
            .OrderBy(t => t)
            .ToListAsync();
    }

    public async Task<IEnumerable<string>> GetBodegasAsync()
    {
        return await _context.Vinos
            .Select(v => v.Bodega)
            .Distinct()
            .OrderBy(b => b)
            .ToListAsync();
    }

    public async Task<bool> ExistsAsync(int id)
        => await _context.Vinos.AnyAsync(v => v.Id == id);

    public async Task<bool> EsDisponibleAsync(int id)
        => await _context.Vinos.AnyAsync(v => v.Id == id && v.Disponible);

    public async Task<decimal> GetPrecioAsync(int id)
        => await _context.Vinos
            .Where(v => v.Id == id)
            .Select(v => v.Precio)
            .FirstOrDefaultAsync();
}
