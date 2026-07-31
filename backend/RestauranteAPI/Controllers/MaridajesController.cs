using Microsoft.AspNetCore.Mvc;
using RestauranteAPI.DTOs;
using RestauranteAPI.Helpers;
using RestauranteAPI.Interfaces.Services;

namespace RestauranteAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class MaridajesController : ControllerBase
{
    private readonly IMaridajeService _maridajeService;

    public MaridajesController(IMaridajeService maridajeService)
    {
        _maridajeService = maridajeService;
    }

    [HttpGet("{platoId:int}")]
    [ProducesResponseType(typeof(ApiResponse<IEnumerable<MaridajeDto>>), 200)]
    public async Task<IActionResult> GetByPlato(int platoId)
    {
        var maridajes = await _maridajeService.GetByPlatoIdAsync(platoId);
        return Ok(ApiResponse<IEnumerable<MaridajeDto>>.Ok(maridajes));
    }
}
