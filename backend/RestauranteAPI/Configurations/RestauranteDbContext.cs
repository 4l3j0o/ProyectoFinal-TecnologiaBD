using Microsoft.EntityFrameworkCore;
using RestauranteAPI.Entities;

namespace RestauranteAPI.Configurations;

public class RestauranteDbContext : DbContext
{
    public RestauranteDbContext(DbContextOptions<RestauranteDbContext> options) : base(options) { }

    public DbSet<Categoria> Categorias { get; set; }
    public DbSet<Ingrediente> Ingredientes { get; set; }
    public DbSet<Plato> Platos { get; set; }
    public DbSet<PlatoIngrediente> PlatoIngredientes { get; set; }
    public DbSet<Vino> Vinos { get; set; }
    public DbSet<Maridaje> Maridajes { get; set; }
    public DbSet<Cliente> Clientes { get; set; }
    public DbSet<Pedido> Pedidos { get; set; }
    public DbSet<PedidoDetalle> PedidoDetalles { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Categoria>(entity =>
        {
            entity.ToTable("Categorias");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).UseIdentityColumn();
            entity.Property(e => e.Nombre).HasMaxLength(100).IsRequired();
            entity.Property(e => e.Descripcion).HasMaxLength(500);
        });

        modelBuilder.Entity<Ingrediente>(entity =>
        {
            entity.ToTable("Ingredientes");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).UseIdentityColumn();
            entity.Property(e => e.Nombre).HasMaxLength(100).IsRequired();
        });

        modelBuilder.Entity<Plato>(entity =>
        {
            entity.ToTable("Platos");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).UseIdentityColumn();
            entity.Property(e => e.Nombre).HasMaxLength(200).IsRequired();
            entity.Property(e => e.Descripcion).HasMaxLength(1000).IsRequired();
            entity.Property(e => e.Precio).HasColumnType("decimal(10,2)");
            entity.Property(e => e.EsVegetariano).HasDefaultValue(false);
            entity.Property(e => e.EsVegano).HasDefaultValue(false);
            entity.Property(e => e.Picante).HasDefaultValue(false);
            entity.Property(e => e.Disponible).HasDefaultValue(true);
            entity.Property(e => e.ImagenUrl).HasMaxLength(500);
            entity.Property(e => e.FechaCreacion).HasDefaultValueSql("GETDATE()");

            entity.HasOne(e => e.Categoria)
                  .WithMany(c => c.Platos)
                  .HasForeignKey(e => e.CategoriaId)
                  .HasConstraintName("FK_Plato_Categoria")
                  .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<PlatoIngrediente>(entity =>
        {
            entity.ToTable("PlatoIngredientes");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).UseIdentityColumn();

            entity.HasOne(e => e.Plato)
                  .WithMany(p => p.PlatoIngredientes)
                  .HasForeignKey(e => e.PlatoId)
                  .HasConstraintName("FK_PlatoIngrediente_Plato")
                  .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(e => e.Ingrediente)
                  .WithMany(i => i.PlatoIngredientes)
                  .HasForeignKey(e => e.IngredienteId)
                  .HasConstraintName("FK_PlatoIngrediente_Ingrediente")
                  .OnDelete(DeleteBehavior.Cascade);

            entity.HasIndex(e => new { e.PlatoId, e.IngredienteId })
                  .IsUnique()
                  .HasDatabaseName("UQ_PlatoIngrediente");
        });

        modelBuilder.Entity<Vino>(entity =>
        {
            entity.ToTable("Vinos");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).UseIdentityColumn();
            entity.Property(e => e.Nombre).HasMaxLength(200).IsRequired();
            entity.Property(e => e.Tipo).HasMaxLength(50).IsRequired();
            entity.Property(e => e.Bodega).HasMaxLength(200).IsRequired();
            entity.Property(e => e.Descripcion).HasMaxLength(1000).IsRequired();
            entity.Property(e => e.Precio).HasColumnType("decimal(10,2)");
            entity.Property(e => e.Disponible).HasDefaultValue(true);
            entity.Property(e => e.ImagenUrl).HasMaxLength(500);
            entity.Property(e => e.FechaCreacion).HasDefaultValueSql("GETDATE()");
        });

        modelBuilder.Entity<Maridaje>(entity =>
        {
            entity.ToTable("Maridajes");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).UseIdentityColumn();
            entity.Property(e => e.Puntuacion).HasColumnType("decimal(3,2)");
            entity.Property(e => e.Origen).HasMaxLength(50);

            entity.HasOne(e => e.Plato)
                  .WithMany(p => p.Maridajes)
                  .HasForeignKey(e => e.PlatoId)
                  .HasConstraintName("FK_Maridaje_Plato")
                  .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(e => e.Vino)
                  .WithMany(v => v.Maridajes)
                  .HasForeignKey(e => e.VinoId)
                  .HasConstraintName("FK_Maridaje_Vino")
                  .OnDelete(DeleteBehavior.Cascade);

            entity.HasIndex(e => new { e.PlatoId, e.VinoId })
                  .IsUnique()
                  .HasDatabaseName("UQ_Maridaje");
        });

        modelBuilder.Entity<Cliente>(entity =>
        {
            entity.ToTable("Clientes");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).UseIdentityColumn();
            entity.Property(e => e.Nombre).HasMaxLength(200).IsRequired();
            entity.Property(e => e.Email).HasMaxLength(200).IsRequired();
            entity.Property(e => e.FechaRegistro).HasDefaultValueSql("GETDATE()");
        });

        modelBuilder.Entity<Pedido>(entity =>
        {
            entity.ToTable("Pedidos");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).UseIdentityColumn();
            entity.Property(e => e.Estado).HasMaxLength(50).HasDefaultValue("Pendiente");
            entity.Property(e => e.Fecha).HasDefaultValueSql("GETDATE()");

            entity.HasOne(e => e.Cliente)
                  .WithMany(c => c.Pedidos)
                  .HasForeignKey(e => e.ClienteId)
                  .HasConstraintName("FK_Pedido_Cliente")
                  .OnDelete(DeleteBehavior.Restrict);
        });

        modelBuilder.Entity<PedidoDetalle>(entity =>
        {
            entity.ToTable("PedidoDetalle");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).UseIdentityColumn();
            entity.Property(e => e.PrecioUnitario).HasColumnType("decimal(10,2)");

            entity.HasOne(e => e.Pedido)
                  .WithMany(p => p.Detalles)
                  .HasForeignKey(e => e.PedidoId)
                  .HasConstraintName("FK_PedidoDetalle_Pedido")
                  .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(e => e.Plato)
                  .WithMany()
                  .HasForeignKey(e => e.PlatoId)
                  .HasConstraintName("FK_PedidoDetalle_Plato")
                  .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne(e => e.Vino)
                  .WithMany()
                  .HasForeignKey(e => e.VinoId)
                  .HasConstraintName("FK_PedidoDetalle_Vino")
                  .OnDelete(DeleteBehavior.Restrict);
        });
    }
}
