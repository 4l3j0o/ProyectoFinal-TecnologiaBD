using AutoMapper;
using RestauranteAPI.DTOs;
using RestauranteAPI.Entities;
using RestauranteAPI.Interfaces.Repositories;
using RestauranteAPI.Interfaces.Services;

namespace RestauranteAPI.Services;

public class PedidoService : IPedidoService
{
    private readonly IPedidoRepository _pedidoRepo;
    private readonly IPlatoRepository _platoRepo;
    private readonly IVinoRepository _vinoRepo;
    private readonly IClienteRepository _clienteRepo;
    private readonly IMapper _mapper;

    public PedidoService(
        IPedidoRepository pedidoRepo,
        IPlatoRepository platoRepo,
        IVinoRepository vinoRepo,
        IClienteRepository clienteRepo,
        IMapper mapper)
    {
        _pedidoRepo = pedidoRepo;
        _platoRepo = platoRepo;
        _vinoRepo = vinoRepo;
        _clienteRepo = clienteRepo;
        _mapper = mapper;
    }

    public async Task<PedidoDto> CreateAsync(CreatePedidoDto dto)
    {

        if (!await _clienteRepo.ExistsAsync(dto.ClienteId))
            throw new KeyNotFoundException($"Cliente con ID {dto.ClienteId} no encontrado.");

        var detalles = new List<PedidoDetalle>();

        foreach (var item in dto.Detalles)
        {
            decimal precioUnitario;

            if (item.PlatoId.HasValue)
            {
                if (!await _platoRepo.ExistsAsync(item.PlatoId.Value))
                    throw new KeyNotFoundException($"Plato con ID {item.PlatoId.Value} no encontrado.");

                if (!await _platoRepo.EsDisponibleAsync(item.PlatoId.Value))
                    throw new InvalidOperationException($"El plato con ID {item.PlatoId.Value} no está disponible.");

                precioUnitario = await _platoRepo.GetPrecioAsync(item.PlatoId.Value);

                detalles.Add(new PedidoDetalle
                {
                    PlatoId = item.PlatoId,
                    VinoId = null,
                    Cantidad = item.Cantidad,
                    PrecioUnitario = precioUnitario
                });
            }
            else if (item.VinoId.HasValue)
            {
                if (!await _vinoRepo.ExistsAsync(item.VinoId.Value))
                    throw new KeyNotFoundException($"Vino con ID {item.VinoId.Value} no encontrado.");

                if (!await _vinoRepo.EsDisponibleAsync(item.VinoId.Value))
                    throw new InvalidOperationException($"El vino con ID {item.VinoId.Value} no está disponible.");

                precioUnitario = await _vinoRepo.GetPrecioAsync(item.VinoId.Value);

                detalles.Add(new PedidoDetalle
                {
                    PlatoId = null,
                    VinoId = item.VinoId,
                    Cantidad = item.Cantidad,
                    PrecioUnitario = precioUnitario
                });
            }
        }

        var pedido = new Pedido
        {
            ClienteId = dto.ClienteId,
            Fecha = DateTime.UtcNow,
            Estado = "Pendiente",
            Detalles = detalles
        };

        var created = await _pedidoRepo.CreateAsync(pedido);
        return _mapper.Map<PedidoDto>(created);
    }

    public async Task<PedidoDto?> GetByIdAsync(int id)
    {
        var pedido = await _pedidoRepo.GetByIdWithDetailsAsync(id);
        return pedido is null ? null : _mapper.Map<PedidoDto>(pedido);
    }
}
