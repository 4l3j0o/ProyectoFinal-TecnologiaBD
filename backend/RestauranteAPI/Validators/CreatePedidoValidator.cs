using FluentValidation;
using RestauranteAPI.DTOs;

namespace RestauranteAPI.Validators;

public class CreatePedidoValidator : AbstractValidator<CreatePedidoDto>
{
    public CreatePedidoValidator()
    {
        RuleFor(x => x.ClienteId)
            .GreaterThan(0).WithMessage("El ClienteId debe ser un valor positivo.");

        RuleFor(x => x.Detalles)
            .NotEmpty().WithMessage("El pedido debe contener al menos un artículo.");

        RuleForEach(x => x.Detalles).SetValidator(new CreatePedidoDetalleValidator());
    }
}

public class CreatePedidoDetalleValidator : AbstractValidator<CreatePedidoDetalleDto>
{
    public CreatePedidoDetalleValidator()
    {
        RuleFor(x => x)
            .Must(d => d.PlatoId.HasValue || d.VinoId.HasValue)
            .WithMessage("Cada detalle debe tener al menos un PlatoId o VinoId.");

        RuleFor(x => x.Cantidad)
            .GreaterThan(0).WithMessage("La cantidad debe ser mayor a cero.");
    }
}

public class SemanticSearchRequestValidator : AbstractValidator<SemanticSearchRequestDto>
{
    public SemanticSearchRequestValidator()
    {
        RuleFor(x => x.Texto)
            .NotEmpty().WithMessage("El texto de búsqueda es requerido.")
            .MaximumLength(500).WithMessage("El texto de búsqueda no puede superar 500 caracteres.");

        RuleFor(x => x.TopK)
            .InclusiveBetween(1, 20).WithMessage("TopK debe estar entre 1 y 20.");
    }
}
