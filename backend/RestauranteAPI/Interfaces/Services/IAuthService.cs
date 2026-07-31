using RestauranteAPI.DTOs;

namespace RestauranteAPI.Interfaces.Services;

public interface IAuthService
{
    Task<AuthResponseDto?> LoginAsync(LoginDto dto);
}
