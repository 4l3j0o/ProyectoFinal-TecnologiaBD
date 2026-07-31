using Microsoft.AspNetCore.Mvc;
using RestauranteAPI.DTOs;
using RestauranteAPI.Helpers;
using RestauranteAPI.Interfaces.Services;

namespace RestauranteAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class VinosController : ControllerBase
{
    private readonly IVinoService _vinoService;

    public VinosController(IVinoService vinoService)
    {
        _vinoService = vinoService;
    }

    [HttpGet]
    [ProducesResponseType(typeof(PagedApiResponse<VinoListDto>), 200)]
    public async Task<IActionResult> GetAll([FromQuery] VinoFiltrosDto filtros)
    {
        var result = await _vinoService.GetPagedAsync(filtros);
        return Ok(result);
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(ApiResponse<VinoDetalleDto>), 200)]
    [ProducesResponseType(404)]
    public async Task<IActionResult> GetById(int id)
    {
        var vino = await _vinoService.GetByIdAsync(id);
        if (vino is null)
            return NotFound(ApiResponse<VinoDetalleDto>.Fail($"Vino {id} no encontrado."));

        return Ok(ApiResponse<VinoDetalleDto>.Ok(vino));
    }

    [HttpGet("destacados")]
    [ProducesResponseType(typeof(ApiResponse<IEnumerable<VinoListDto>>), 200)]
    public async Task<IActionResult> GetDestacados([FromQuery] int cantidad = 4)
    {
        var vinos = await _vinoService.GetDestacadosAsync(cantidad);
        return Ok(ApiResponse<IEnumerable<VinoListDto>>.Ok(vinos));
    }

    [HttpGet("tipos")]
    [ProducesResponseType(typeof(ApiResponse<IEnumerable<string>>), 200)]
    public async Task<IActionResult> GetTipos()
    {
        var tipos = await _vinoService.GetTiposAsync();
        return Ok(ApiResponse<IEnumerable<string>>.Ok(tipos));
    }

    [HttpGet("bodegas")]
    [ProducesResponseType(typeof(ApiResponse<IEnumerable<string>>), 200)]
    public async Task<IActionResult> GetBodegas()
    {
        var bodegas = await _vinoService.GetBodegasAsync();
        return Ok(ApiResponse<IEnumerable<string>>.Ok(bodegas));
    }
}
