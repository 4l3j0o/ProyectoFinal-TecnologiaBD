namespace RestauranteAPI.Entities;

public class Plato
{
    public int Id { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public int CategoriaId { get; set; }
    public string Descripcion { get; set; } = string.Empty;
    public decimal Precio { get; set; }
    public bool EsVegetariano { get; set; }
    public bool EsVegano { get; set; }
    public bool Picante { get; set; }
    public bool Disponible { get; set; }
    public string? ImagenUrl { get; set; }
    public DateTime FechaCreacion { get; set; }

    public Categoria Categoria { get; set; } = null!;
    public ICollection<PlatoIngrediente> PlatoIngredientes { get; set; } = new List<PlatoIngrediente>();
    public ICollection<Maridaje> Maridajes { get; set; } = new List<Maridaje>();
}
