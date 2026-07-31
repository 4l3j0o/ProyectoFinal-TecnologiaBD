namespace RestauranteAPI.Entities;

public class Vino
{
    public int Id { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public string Tipo { get; set; } = string.Empty;
    public string Bodega { get; set; } = string.Empty;
    public int? Anio { get; set; }
    public string Descripcion { get; set; } = string.Empty;
    public decimal Precio { get; set; }
    public bool Disponible { get; set; }
    public string? ImagenUrl { get; set; }
    public DateTime FechaCreacion { get; set; }

    public ICollection<Maridaje> Maridajes { get; set; } = new List<Maridaje>();
}
