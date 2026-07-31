using Microsoft.EntityFrameworkCore;
using RestauranteAPI.Configurations;
using RestauranteAPI.Entities;
using RestauranteAPI.Interfaces.Repositories;

namespace RestauranteAPI.Repositories;

public class ClienteRepository : IClienteRepository
{
    private readonly RestauranteDbContext _context;

    public ClienteRepository(RestauranteDbContext context)
    {
        _context = context;
    }

    public async Task<Cliente?> GetByIdAsync(int id)
    {
        return await _context.Clientes
            .AsNoTracking()
            .FirstOrDefaultAsync(c => c.Id == id);
    }

    public async Task<Cliente?> GetByEmailAsync(string email)
    {
        return await _context.Clientes
            .AsNoTracking()
            .FirstOrDefaultAsync(c => c.Email == email);
    }

    public async Task<Cliente> CreateAsync(Cliente cliente)
    {
        _context.Clientes.Add(cliente);
        await _context.SaveChangesAsync();
        return cliente;
    }

    public async Task<bool> ExistsAsync(int id)
        => await _context.Clientes.AnyAsync(c => c.Id == id);
}
