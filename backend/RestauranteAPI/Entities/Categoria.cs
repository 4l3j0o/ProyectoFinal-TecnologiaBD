namespace RestauranteAPI.Entities;

public class Categoria
{
    public int Id { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public string? Descripcion { get; set; }

    public ICollection<Plato> Platos { get; set; } = new List<Plato>();
}
