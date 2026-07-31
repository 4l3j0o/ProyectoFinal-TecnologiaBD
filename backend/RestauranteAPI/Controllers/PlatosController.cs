using Microsoft.AspNetCore.Mvc;
using RestauranteAPI.DTOs;
using RestauranteAPI.Helpers;
using RestauranteAPI.Interfaces.Services;

namespace RestauranteAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class PlatosController : ControllerBase
{
    private readonly IPlatoService _platoService;

    public PlatosController(IPlatoService platoService)
    {
        _platoService = platoService;
    }

    [HttpGet]
    [ProducesResponseType(typeof(PagedApiResponse<PlatoListDto>), 200)]
    public async Task<IActionResult> GetAll([FromQuery] PlatoFiltrosDto filtros)
    {
        var result = await _platoService.GetPagedAsync(filtros);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(ApiResponse<PlatoDetalleDto>), 200)]
    [ProducesResponseType(404)]
    public async Task<IActionResult> GetById(int id)
    {
        var plato = await _platoService.GetByIdAsync(id);
        if (plato is null)
            return NotFound(ApiResponse<PlatoDetalleDto>.Fail($"Plato {id} no encontrado."));

        return Ok(ApiResponse<PlatoDetalleDto>.Ok(plato));
    }

    [HttpGet("destacados")]
    [ProducesResponseType(typeof(ApiResponse<IEnumerable<PlatoListDto>>), 200)]
    public async Task<IActionResult> GetDestacados([FromQuery] int cantidad = 6)
    {
        var platos = await _platoService.GetDestacadosAsync(cantidad);
        return Ok(ApiResponse<IEnumerable<PlatoListDto>>.Ok(platos));
    }
}
