using Microsoft.EntityFrameworkCore;
using RestauranteAPI.Configurations;
using RestauranteAPI.Entities;
using RestauranteAPI.Interfaces.Repositories;

namespace RestauranteAPI.Repositories;

public class PedidoRepository : IPedidoRepository
{
    private readonly RestauranteDbContext _context;

    public PedidoRepository(RestauranteDbContext context)
    {
        _context = context;
    }

    public async Task<Pedido?> GetByIdWithDetailsAsync(int id)
    {
        return await _context.Pedidos
            .Include(p => p.Cliente)
            .Include(p => p.Detalles)
                .ThenInclude(d => d.Plato)
            .Include(p => p.Detalles)
                .ThenInclude(d => d.Vino)
            .AsNoTracking()
            .FirstOrDefaultAsync(p => p.Id == id);
    }

    public async Task<Pedido> CreateAsync(Pedido pedido)
    {
        _context.Pedidos.Add(pedido);
        await _context.SaveChangesAsync();

        return (await GetByIdWithDetailsAsync(pedido.Id))!;
    }
}
