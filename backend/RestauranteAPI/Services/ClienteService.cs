using AutoMapper;
using RestauranteAPI.DTOs;
using RestauranteAPI.Entities;
using RestauranteAPI.Interfaces.Repositories;
using RestauranteAPI.Interfaces.Services;

namespace RestauranteAPI.Services;

public class ClienteService : IClienteService
{
    private readonly IClienteRepository _clienteRepo;
    private readonly IMapper _mapper;

    public ClienteService(IClienteRepository clienteRepo, IMapper mapper)
    {
        _clienteRepo = clienteRepo;
        _mapper = mapper;
    }

    public async Task<ClienteDto?> GetByIdAsync(int id)
    {
        var cliente = await _clienteRepo.GetByIdAsync(id);
        return cliente is null ? null : _mapper.Map<ClienteDto>(cliente);
    }

    public async Task<ClienteDto> CreateAsync(CreateClienteDto dto)
    {
        var cliente = new Cliente
        {
            Nombre = dto.Nombre.Trim(),
            Email = dto.Email.Trim().ToLower(),
            FechaRegistro = DateTime.UtcNow
        };

        var created = await _clienteRepo.CreateAsync(cliente);
        return _mapper.Map<ClienteDto>(created);
    }

    public async Task<ClienteDto> GetOrCreateByEmailAsync(CreateClienteDto dto)
    {
        var existing = await _clienteRepo.GetByEmailAsync(dto.Email.Trim().ToLower());
        if (existing is not null)
            return _mapper.Map<ClienteDto>(existing);

        return await CreateAsync(dto);
    }
}
