USE RestauranteDB;
GO

DECLARE @search_embedding VECTOR(768) =
    '[0.1, -0.2, 0.3, ...]';

SELECT TOP 5
    p.Id,
    p.Nombre,
    p.Descripcion,
    p.Precio,
    c.Nombre AS Categoria,

    DISTANCE_COSINE(p.Embedding, @search_embedding) AS Similarity
FROM Platos p
INNER JOIN Categorias c ON p.CategoriaId = c.Id
WHERE
    p.Embedding IS NOT NULL
    AND p.Disponible = 1
ORDER BY
    DISTANCE_COSINE(p.Embedding, @search_embedding) ASC;
GO

DECLARE @plato_id INT = 4;

DECLARE @plato_embedding VECTOR(768);
SELECT @plato_embedding = Embedding
FROM Platos
WHERE Id = @plato_id;

SELECT TOP 5
    v.Id,
    v.Nombre,
    v.Tipo,
    v.Bodega,
    v.Descripcion,
    v.Precio,
    DISTANCE_COSINE(v.Embedding, @plato_embedding) AS Similarity
FROM Vinos v
WHERE
    v.Embedding IS NOT NULL
    AND v.Disponible = 1
ORDER BY
    DISTANCE_COSINE(v.Embedding, @plato_embedding) ASC;
GO

DECLARE @search_embedding VECTOR(768) =
    '[0.1, -0.2, 0.3, ...]';

SELECT TOP 5
    p.Id,
    p.Nombre,
    p.Descripcion,
    p.Precio,
    c.Nombre AS Categoria,
    DISTANCE_COSINE(p.Embedding, @search_embedding) AS Similarity
FROM Platos p
INNER JOIN Categorias c ON p.CategoriaId = c.Id
WHERE
    p.Embedding IS NOT NULL
    AND p.Disponible = 1
    AND p.EsVegetariano = 1
ORDER BY
    DISTANCE_COSINE(p.Embedding, @search_embedding) ASC;
GO

DECLARE @search_embedding VECTOR(768) =
    '[0.1, -0.2, 0.3, ...]';

SELECT TOP 5
    v.Id,
    v.Nombre,
    v.Tipo,
    v.Bodega,
    v.Anio,
    v.Descripcion,
    v.Precio,
    DISTANCE_COSINE(v.Embedding, @search_embedding) AS Similarity
FROM Vinos v
WHERE
    v.Embedding IS NOT NULL
    AND v.Disponible = 1
    AND v.Tipo = 'Tinto'
ORDER BY
    DISTANCE_COSINE(v.Embedding, @search_embedding) ASC;
GO

DECLARE @reference_plato_id INT = 4;

DECLARE @reference_embedding VECTOR(768);
SELECT @reference_embedding = Embedding
FROM Platos
WHERE Id = @reference_plato_id;

SELECT TOP 5
    p.Id,
    p.Nombre,
    p.Descripcion,
    p.Precio,
    c.Nombre AS Categoria,
    DISTANCE_COSINE(p.Embedding, @reference_embedding) AS Similarity
FROM Platos p
INNER JOIN Categorias c ON p.CategoriaId = c.Id
WHERE
    p.Embedding IS NOT NULL
    AND p.Disponible = 1
    AND p.Id != @reference_plato_id
ORDER BY
    DISTANCE_COSINE(p.Embedding, @reference_embedding) ASC;
GO

SELECT
    p.Nombre AS Plato,
    v.Nombre AS Vino,
    v.Tipo AS TipoVino,
    DISTANCE_COSINE(p.Embedding, v.Embedding) AS Similarity
FROM Platos p
CROSS JOIN Vinos v
WHERE
    p.Embedding IS NOT NULL
    AND v.Embedding IS NOT NULL
    AND p.Disponible = 1
    AND v.Disponible = 1
ORDER BY
    p.Nombre,
    DISTANCE_COSINE(p.Embedding, v.Embedding) ASC;
GO

DECLARE @search_embedding VECTOR(768) =
    '[0.1, -0.2, 0.3, ...]';

SELECT TOP 5
    p.Id,
    p.Nombre,
    p.Descripcion,
    p.Precio,
    c.Nombre AS Categoria,
    STRING_AGG(i.Nombre, ', ') AS Ingredientes,
    DISTANCE_COSINE(p.Embedding, @search_embedding) AS Similarity
FROM Platos p
INNER JOIN Categorias c ON p.CategoriaId = c.Id
INNER JOIN PlatoIngredientes pi ON p.Id = pi.PlatoId
INNER JOIN Ingredientes i ON pi.IngredienteId = i.Id
WHERE
    p.Embedding IS NOT NULL
    AND p.Disponible = 1
    AND i.Nombre IN ('Tomate', 'Cebolla', 'Ajo')
GROUP BY
    p.Id, p.Nombre, p.Descripcion, p.Precio, c.Nombre, p.Embedding
ORDER BY
    DISTANCE_COSINE(p.Embedding, @search_embedding) ASC;
GO

SELECT
    m.PlatoId,
    p.Nombre AS Plato,
    m.VinoId,
    v.Nombre AS Vino,
    m.Puntuacion AS PuntuacionManual,
    DISTANCE_COSINE(p.Embedding, v.Embedding) AS SimilitudSemantica,
    m.Origen
FROM Maridajes m
INNER JOIN Platos p ON m.PlatoId = p.Id
INNER JOIN Vinos v ON m.VinoId = v.Id
WHERE
    p.Embedding IS NOT NULL
    AND v.Embedding IS NOT NULL
ORDER BY
    m.PlatoId,
    DISTANCE_COSINE(p.Embedding, v.Embedding) ASC;
GO

DECLARE @search_embedding VECTOR(768) =
    '[0.1, -0.2, 0.3, ...]';
DECLARE @min_price DECIMAL(10,2) = 10.00;
DECLARE @max_price DECIMAL(10,2) = 20.00;

SELECT TOP 5
    p.Id,
    p.Nombre,
    p.Descripcion,
    p.Precio,
    c.Nombre AS Categoria,
    DISTANCE_COSINE(p.Embedding, @search_embedding) AS Similarity
FROM Platos p
INNER JOIN Categorias c ON p.CategoriaId = c.Id
WHERE
    p.Embedding IS NOT NULL
    AND p.Disponible = 1
    AND p.Precio BETWEEN @min_price AND @max_price
ORDER BY
    DISTANCE_COSINE(p.Embedding, @search_embedding) ASC;
GO

SELECT
    COUNT(*) AS TotalPlatos,
    SUM(CASE WHEN Embedding IS NOT NULL THEN 1 ELSE 0 END) AS ConEmbedding,
    SUM(CASE WHEN Embedding IS NULL THEN 1 ELSE 0 END) AS SinEmbedding
FROM Platos;
GO

SELECT
    COUNT(*) AS TotalVinos,
    SUM(CASE WHEN Embedding IS NOT NULL THEN 1 ELSE 0 END) AS ConEmbedding,
    SUM(CASE WHEN Embedding IS NULL THEN 1 ELSE 0 END) AS SinEmbedding
FROM Vinos;
GO

SELECT 'Platos' AS Tipo, COUNT(*) AS Cantidad
FROM Platos WHERE Embedding IS NULL
UNION ALL
SELECT 'Vinos', COUNT(*)
FROM Vinos WHERE Embedding IS NULL;
GO

PRINT 'Queries de ejemplo ejecutados correctamente.';
