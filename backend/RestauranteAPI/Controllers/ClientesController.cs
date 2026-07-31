using Microsoft.AspNetCore.Mvc;
using RestauranteAPI.DTOs;
using RestauranteAPI.Helpers;
using RestauranteAPI.Interfaces.Services;

namespace RestauranteAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class ClientesController : ControllerBase
{
    private readonly IClienteService _clienteService;

    public ClientesController(IClienteService clienteService)
    {
        _clienteService = clienteService;
    }

    [HttpPost]
    [ProducesResponseType(typeof(ApiResponse<ClienteDto>), 200)]
    [ProducesResponseType(typeof(ApiResponse<ClienteDto>), 400)]
    public async Task<IActionResult> Create([FromBody] CreateClienteDto dto)
    {
        var cliente = await _clienteService.GetOrCreateByEmailAsync(dto);
        return Ok(ApiResponse<ClienteDto>.Ok(cliente, "Cliente registrado exitosamente."));
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(ApiResponse<ClienteDto>), 200)]
    [ProducesResponseType(404)]
    public async Task<IActionResult> GetById(int id)
    {
        var cliente = await _clienteService.GetByIdAsync(id);
        if (cliente is null)
            return NotFound(ApiResponse<ClienteDto>.Fail($"Cliente {id} no encontrado."));

        return Ok(ApiResponse<ClienteDto>.Ok(cliente));
    }
}
