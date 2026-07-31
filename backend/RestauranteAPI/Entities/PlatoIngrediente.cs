namespace RestauranteAPI.Entities;

public class PlatoIngrediente
{
    public int Id { get; set; }
    public int PlatoId { get; set; }
    public int IngredienteId { get; set; }

    public Plato Plato { get; set; } = null!;
    public Ingrediente Ingrediente { get; set; } = null!;
}
