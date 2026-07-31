using Microsoft.AspNetCore.Mvc;
using RestauranteAPI.DTOs;
using RestauranteAPI.Helpers;
using RestauranteAPI.Interfaces.Services;

namespace RestauranteAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class PedidosController : ControllerBase
{
    private readonly IPedidoService _pedidoService;

    public PedidosController(IPedidoService pedidoService)
    {
        _pedidoService = pedidoService;
    }

    [HttpPost]
    [ProducesResponseType(typeof(ApiResponse<PedidoDto>), 201)]
    [ProducesResponseType(typeof(ApiResponse<PedidoDto>), 400)]
    [ProducesResponseType(typeof(ApiResponse<PedidoDto>), 404)]
    public async Task<IActionResult> Create([FromBody] CreatePedidoDto dto)
    {
        var pedido = await _pedidoService.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = pedido.Id },
            ApiResponse<PedidoDto>.Ok(pedido, "Pedido creado exitosamente."));
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(ApiResponse<PedidoDto>), 200)]
    [ProducesResponseType(404)]
    public async Task<IActionResult> GetById(int id)
    {
        var pedido = await _pedidoService.GetByIdAsync(id);
        if (pedido is null)
            return NotFound(ApiResponse<PedidoDto>.Fail($"Pedido {id} no encontrado."));

        return Ok(ApiResponse<PedidoDto>.Ok(pedido));
    }
}
