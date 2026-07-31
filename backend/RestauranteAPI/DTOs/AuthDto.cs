namespace RestauranteAPI.DTOs;

public class LoginDto
{
    public string Username { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}

public record AuthResponseDto(
    string Token,
    string Username,
    DateTime Expiration
);
