using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using RestauranteAPI.DTOs;
using RestauranteAPI.Interfaces.Services;

namespace RestauranteAPI.Services;

public class AuthService : IAuthService
{
    private readonly IConfiguration _configuration;

    public AuthService(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public Task<AuthResponseDto?> LoginAsync(LoginDto dto)
    {
        var adminUsername = _configuration["Admin:Username"] ?? "admin";
        var adminPassword = _configuration["Admin:Password"] ?? "Admin@2025!";

        if (!dto.Username.Equals(adminUsername, StringComparison.OrdinalIgnoreCase)
            || dto.Password != adminPassword)
        {
            return Task.FromResult<AuthResponseDto?>(null);
        }

        var token = GenerateJwtToken(dto.Username);
        return Task.FromResult<AuthResponseDto?>(token);
    }

    private AuthResponseDto GenerateJwtToken(string username)
    {
        var jwtKey = _configuration["Jwt:Key"]!;
        var jwtIssuer = _configuration["Jwt:Issuer"]!;
        var jwtAudience = _configuration["Jwt:Audience"]!;
        var expirationHours = int.Parse(_configuration["Jwt:ExpirationHours"] ?? "24");

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey));
        var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
        var expiration = DateTime.UtcNow.AddHours(expirationHours);

        var claims = new[]
        {
            new Claim(ClaimTypes.Name, username),
            new Claim(ClaimTypes.Role, "Admin"),
            new Claim(JwtRegisteredClaimNames.Sub, username),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
        };

        var token = new JwtSecurityToken(
            issuer: jwtIssuer,
            audience: jwtAudience,
            claims: claims,
            expires: expiration,
            signingCredentials: credentials
        );

        return new AuthResponseDto(
            new JwtSecurityTokenHandler().WriteToken(token),
            username,
            expiration
        );
    }
}
