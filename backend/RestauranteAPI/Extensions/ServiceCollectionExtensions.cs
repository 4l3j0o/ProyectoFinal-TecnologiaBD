using AutoMapper;
using FluentValidation;
using FluentValidation.AspNetCore;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using RestauranteAPI.Configurations;
using RestauranteAPI.Interfaces.Repositories;
using RestauranteAPI.Interfaces.Services;
using RestauranteAPI.Repositories;
using RestauranteAPI.Services;
using System.Text;

namespace RestauranteAPI.Extensions;

public static class ServiceCollectionExtensions
{
    public static IServiceCollection AddApplicationServices(
        this IServiceCollection services,
        IConfiguration configuration)
    {

        services.AddDbContext<RestauranteDbContext>(options =>
            options.UseSqlServer(
                configuration.GetConnectionString("DefaultConnection"),
                sqlOptions =>
                {
                    sqlOptions.EnableRetryOnFailure(
                        maxRetryCount: 5,
                        maxRetryDelay: TimeSpan.FromSeconds(10),
                        errorNumbersToAdd: null);
                }
            )
        );

        services.AddAutoMapper(typeof(Program));

        services.AddFluentValidationAutoValidation();
        services.AddValidatorsFromAssemblyContaining<Program>();

        var ollamaUrl = configuration["OllamaUrl"] ?? "http://localhost:11434";
        services.AddHttpClient("Ollama", client =>
        {
            client.BaseAddress = new Uri(ollamaUrl);
            client.Timeout = TimeSpan.FromSeconds(120);
            client.DefaultRequestHeaders.Add("Accept", "application/json");
        });

        services.AddScoped<ICategoriaRepository, CategoriaRepository>();
        services.AddScoped<IPlatoRepository, PlatoRepository>();
        services.AddScoped<IVinoRepository, VinoRepository>();
        services.AddScoped<IMaridajeRepository, MaridajeRepository>();
        services.AddScoped<IPedidoRepository, PedidoRepository>();
        services.AddScoped<IClienteRepository, ClienteRepository>();

        services.AddScoped<ICategoriaService, CategoriaService>();
        services.AddScoped<IPlatoService, PlatoService>();
        services.AddScoped<IVinoService, VinoService>();
        services.AddScoped<IMaridajeService, MaridajeService>();
        services.AddScoped<IPedidoService, PedidoService>();
        services.AddScoped<IClienteService, ClienteService>();
        services.AddScoped<ISemanticSearchService, SemanticSearchService>();
        services.AddScoped<IAuthService, AuthService>();

        var jwtKey = configuration["Jwt:Key"]
            ?? throw new InvalidOperationException("Jwt:Key no configurada en appsettings.");
        var jwtIssuer = configuration["Jwt:Issuer"] ?? "RestauranteAPI";
        var jwtAudience = configuration["Jwt:Audience"] ?? "RestauranteClient";

        services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
            .AddJwtBearer(options =>
            {
                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateLifetime = true,
                    ValidateIssuerSigningKey = true,
                    ValidIssuer = jwtIssuer,
                    ValidAudience = jwtAudience,
                    IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey)),
                    ClockSkew = TimeSpan.Zero
                };
            });

        services.AddAuthorization();

        services.AddCors(options =>
        {
            options.AddPolicy("AllowAll", policy =>
            {
                policy.AllowAnyOrigin()
                      .AllowAnyMethod()
                      .AllowAnyHeader();
            });
        });

        services.AddControllers()
            .AddJsonOptions(options =>
            {
                options.JsonSerializerOptions.PropertyNamingPolicy = System.Text.Json.JsonNamingPolicy.CamelCase;
                options.JsonSerializerOptions.DefaultIgnoreCondition = System.Text.Json.Serialization.JsonIgnoreCondition.WhenWritingNull;
            });

        services.AddEndpointsApiExplorer();
        services.AddSwaggerGen(c =>
        {
            c.SwaggerDoc("v1", new OpenApiInfo
            {
                Title = "Restaurante API",
                Version = "v1",
                Description = @"
API REST para sistema de restaurante de alta gama con búsqueda semántica.

**Características:**
- Catálogo de platos y vinos con filtros avanzados
- Búsqueda semántica usando Ollama (nomic-embed-text) + SQL Server 2025 VECTOR
- Maridajes automáticos por similitud de embeddings
- Sistema de pedidos completo
- Autenticación JWT para panel administrativo",
                Contact = new OpenApiContact
                {
                    Name = "Restaurante API",
                    Email = "admin@restaurante.com"
                }
            });

            c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
            {
                Description = "JWT Authorization. Ejemplo: 'Bearer eyJhbG...'",
                Name = "Authorization",
                In = ParameterLocation.Header,
                Type = SecuritySchemeType.ApiKey,
                Scheme = "Bearer"
            });

            c.AddSecurityRequirement(new OpenApiSecurityRequirement
            {
                {
                    new OpenApiSecurityScheme
                    {
                        Reference = new OpenApiReference
                        {
                            Type = ReferenceType.SecurityScheme,
                            Id = "Bearer"
                        }
                    },
                    Array.Empty<string>()
                }
            });
        });

        return services;
    }
}
