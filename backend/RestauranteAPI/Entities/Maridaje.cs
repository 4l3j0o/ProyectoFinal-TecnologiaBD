namespace RestauranteAPI.Entities;

public class Maridaje
{
    public int Id { get; set; }
    public int PlatoId { get; set; }
    public int VinoId { get; set; }
    public decimal? Puntuacion { get; set; }
    public string? Origen { get; set; }

    public Plato Plato { get; set; } = null!;
    public Vino Vino { get; set; } = null!;
}
