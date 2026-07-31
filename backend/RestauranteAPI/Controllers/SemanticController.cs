using Microsoft.AspNetCore.Mvc;
using RestauranteAPI.DTOs;
using RestauranteAPI.Helpers;
using RestauranteAPI.Interfaces.Services;

namespace RestauranteAPI.Controllers;

[ApiController]
[Route("api/semantic")]
[Produces("application/json")]
public class SemanticController : ControllerBase
{
    private readonly ISemanticSearchService _semanticService;

    public SemanticController(ISemanticSearchService semanticService)
    {
        _semanticService = semanticService;
    }

    [HttpPost("search")]
    [ProducesResponseType(typeof(ApiResponse<SemanticSearchResponseDto>), 200)]
    [ProducesResponseType(typeof(ApiResponse<SemanticSearchResponseDto>), 400)]
    public async Task<IActionResult> Search([FromBody] SemanticSearchRequestDto request)
    {
        var result = await _semanticService.SearchAsync(request);
        return Ok(ApiResponse<SemanticSearchResponseDto>.Ok(result));
    }

    [HttpPost("embedding")]
    [ProducesResponseType(200)]
    [ProducesResponseType(503)]
    public async Task<IActionResult> GenerateEmbedding([FromBody] string texto)
    {
        var embedding = await _semanticService.GenerateEmbeddingAsync(texto);
        if (embedding is null)
            return StatusCode(503, ApiResponse<object>.Fail("Ollama no disponible o modelo no instalado."));

        return Ok(ApiResponse<object>.Ok(new
        {
            texto,
            dimension = embedding.Length,
            preview = embedding.Take(5).ToArray()
        }));
    }
}
