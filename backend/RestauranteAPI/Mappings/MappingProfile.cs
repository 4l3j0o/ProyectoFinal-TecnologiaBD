using AutoMapper;
using RestauranteAPI.DTOs;
using RestauranteAPI.Entities;

namespace RestauranteAPI.Mappings;

public class MappingProfile : Profile
{
    public MappingProfile()
    {

        CreateMap<Categoria, CategoriaDto>()
            .ConstructUsing(src => new CategoriaDto(
                src.Id,
                src.Nombre,
                src.Descripcion,
                src.Platos.Count
            ));

        CreateMap<Ingrediente, IngredienteDto>()
            .ConstructUsing(src => new IngredienteDto(src.Id, src.Nombre));

        CreateMap<Plato, PlatoListDto>()
            .ConstructUsing(src => new PlatoListDto(
                src.Id,
                src.Nombre,
                src.Descripcion,
                src.Precio,
                src.EsVegetariano,
                src.EsVegano,
                src.Picante,
                src.Disponible,
                src.ImagenUrl,
                src.Categoria != null ? src.Categoria.Nombre : string.Empty,
                src.CategoriaId
            ))
            .ForMember(dest => dest.Categoria, opt => opt.Ignore());

        CreateMap<Plato, PlatoDetalleDto>()
            .ConstructUsing((src, ctx) => new PlatoDetalleDto(
                src.Id,
                src.Nombre,
                src.Descripcion,
                src.Precio,
                src.EsVegetariano,
                src.EsVegano,
                src.Picante,
                src.Disponible,
                src.ImagenUrl,
                src.FechaCreacion,
                ctx.Mapper.Map<CategoriaDto>(src.Categoria),
                src.PlatoIngredientes
                    .Select(pi => ctx.Mapper.Map<IngredienteDto>(pi.Ingrediente)),
                src.Maridajes
                    .Select(m => new MaridajeVinoDto(
                        m.VinoId,
                        m.Vino.Nombre,
                        m.Vino.Tipo,
                        m.Vino.Bodega,
                        m.Vino.Anio,
                        m.Vino.Precio,
                        m.Vino.ImagenUrl,
                        m.Puntuacion,
                        m.Origen
                    )),
                Enumerable.Empty<VinoSimilarDto>()
            ));

        CreateMap<Vino, VinoListDto>()
            .ConstructUsing(src => new VinoListDto(
                src.Id,
                src.Nombre,
                src.Tipo,
                src.Bodega,
                src.Anio,
                src.Descripcion,
                src.Precio,
                src.Disponible,
                src.ImagenUrl
            ));

        CreateMap<Vino, VinoDetalleDto>()
            .ConstructUsing(src => new VinoDetalleDto(
                src.Id,
                src.Nombre,
                src.Tipo,
                src.Bodega,
                src.Anio,
                src.Descripcion,
                src.Precio,
                src.Disponible,
                src.ImagenUrl,
                src.FechaCreacion
            ));

        CreateMap<Maridaje, MaridajeDto>()
            .ConstructUsing(src => new MaridajeDto(
                src.Id,
                src.PlatoId,
                src.Plato != null ? src.Plato.Nombre : string.Empty,
                src.VinoId,
                src.Vino != null ? src.Vino.Nombre : string.Empty,
                src.Vino != null ? src.Vino.Tipo : string.Empty,
                src.Vino != null ? src.Vino.Bodega : string.Empty,
                src.Vino != null ? src.Vino.Anio : null,
                src.Vino != null ? src.Vino.Precio : 0,
                src.Vino != null ? src.Vino.ImagenUrl : null,
                src.Puntuacion,
                src.Origen
            ));

        CreateMap<Cliente, ClienteDto>()
            .ConstructUsing(src => new ClienteDto(
                src.Id,
                src.Nombre,
                src.Email,
                src.FechaRegistro
            ));

        CreateMap<Pedido, PedidoDto>()
            .ConstructUsing((src, ctx) => new PedidoDto(
                src.Id,
                src.ClienteId,
                src.Cliente != null ? src.Cliente.Nombre : string.Empty,
                src.Cliente != null ? src.Cliente.Email : string.Empty,
                src.Fecha,
                src.Estado,
                src.Detalles.Sum(d => d.Cantidad * d.PrecioUnitario),
                src.Detalles.Select(d => ctx.Mapper.Map<PedidoDetalleDto>(d))
            ));

        CreateMap<PedidoDetalle, PedidoDetalleDto>()
            .ConstructUsing(src => new PedidoDetalleDto(
                src.Id,
                src.PlatoId,
                src.Plato != null ? src.Plato.Nombre : null,
                src.VinoId,
                src.Vino != null ? src.Vino.Nombre : null,
                src.Cantidad,
                src.PrecioUnitario,
                src.Cantidad * src.PrecioUnitario
            ));
    }
}
