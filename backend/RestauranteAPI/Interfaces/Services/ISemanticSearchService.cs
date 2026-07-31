using RestauranteAPI.DTOs;

namespace RestauranteAPI.Interfaces.Services;

public interface ISemanticSearchService
{
    Task<SemanticSearchResponseDto> SearchAsync(SemanticSearchRequestDto request);
    Task<IEnumerable<VinoSimilarDto>> GetSimilarVinosForPlatoAsync(int platoId, int topK = 3);
    Task<float[]?> GenerateEmbeddingAsync(string text);
}
