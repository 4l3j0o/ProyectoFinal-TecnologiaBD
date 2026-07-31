USE master;
GO

IF EXISTS (SELECT name FROM sys.databases WHERE name = 'RestauranteDB')
BEGIN
    ALTER DATABASE RestauranteDB SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
    DROP DATABASE RestauranteDB;
END
GO

CREATE DATABASE RestauranteDB;
GO

USE RestauranteDB;
GO

CREATE TABLE Categorias (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(100) NOT NULL UNIQUE,
    Descripcion NVARCHAR(500) NULL
);
GO

CREATE TABLE Ingredientes (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(100) NOT NULL UNIQUE
);
GO

CREATE TABLE Platos (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(200) NOT NULL,
    CategoriaId INT NOT NULL,
    Descripcion NVARCHAR(1000) NOT NULL,
    Precio DECIMAL(10,2) NOT NULL CHECK (Precio >= 0),
    EsVegetariano BIT NOT NULL DEFAULT 0,
    EsVegano BIT NOT NULL DEFAULT 0,
    Picante BIT NOT NULL DEFAULT 0,
    Disponible BIT NOT NULL DEFAULT 1,
    ImagenUrl NVARCHAR(500) NULL,
    Embedding VECTOR(768) NULL,
    FechaCreacion DATETIME2 NOT NULL DEFAULT GETDATE(),
    CONSTRAINT FK_Plato_Categoria FOREIGN KEY (CategoriaId) REFERENCES Categorias(Id)
);
GO

CREATE TABLE PlatoIngredientes (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    PlatoId INT NOT NULL,
    IngredienteId INT NOT NULL,
    CONSTRAINT FK_PlatoIngrediente_Plato FOREIGN KEY (PlatoId) REFERENCES Platos(Id) ON DELETE CASCADE,
    CONSTRAINT FK_PlatoIngrediente_Ingrediente FOREIGN KEY (IngredienteId) REFERENCES Ingredientes(Id) ON DELETE CASCADE,
    CONSTRAINT UQ_PlatoIngrediente UNIQUE (PlatoId, IngredienteId)
);
GO

CREATE TABLE Vinos (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(200) NOT NULL,
    Tipo NVARCHAR(50) NOT NULL,
    Bodega NVARCHAR(200) NOT NULL,
    Anio INT NULL CHECK (Anio > 1900 AND Anio <= YEAR(GETDATE()) + 1),
    Descripcion NVARCHAR(1000) NOT NULL,
    Precio DECIMAL(10,2) NOT NULL CHECK (Precio >= 0),
    Disponible BIT NOT NULL DEFAULT 1,
    ImagenUrl NVARCHAR(500) NULL,
    Embedding VECTOR(768) NULL,
    FechaCreacion DATETIME2 NOT NULL DEFAULT GETDATE()
);
GO

CREATE TABLE Maridajes (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    PlatoId INT NOT NULL,
    VinoId INT NOT NULL,
    Puntuacion DECIMAL(3,2) NULL CHECK (Puntuacion >= 0 AND Puntuacion <= 10),
    Origen NVARCHAR(50) NULL,
    CONSTRAINT FK_Maridaje_Plato FOREIGN KEY (PlatoId) REFERENCES Platos(Id) ON DELETE CASCADE,
    CONSTRAINT FK_Maridaje_Vino FOREIGN KEY (VinoId) REFERENCES Vinos(Id) ON DELETE CASCADE,
    CONSTRAINT UQ_Maridaje UNIQUE (PlatoId, VinoId)
);
GO

CREATE TABLE Clientes (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(200) NOT NULL,
    Email NVARCHAR(200) NOT NULL UNIQUE,
    FechaRegistro DATETIME2 NOT NULL DEFAULT GETDATE()
);
GO

CREATE TABLE Pedidos (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    ClienteId INT NOT NULL,
    Fecha DATETIME2 NOT NULL DEFAULT GETDATE(),
    Estado NVARCHAR(50) NOT NULL DEFAULT 'Pendiente',
    CONSTRAINT FK_Pedido_Cliente FOREIGN KEY (ClienteId) REFERENCES Clientes(Id)
);
GO

CREATE TABLE PedidoDetalle (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    PedidoId INT NOT NULL,
    PlatoId INT NULL,
    VinoId INT NULL,
    Cantidad INT NOT NULL CHECK (Cantidad > 0),
    PrecioUnitario DECIMAL(10,2) NOT NULL CHECK (PrecioUnitario >= 0),
    CONSTRAINT FK_PedidoDetalle_Pedido FOREIGN KEY (PedidoId) REFERENCES Pedidos(Id) ON DELETE CASCADE,
    CONSTRAINT FK_PedidoDetalle_Plato FOREIGN KEY (PlatoId) REFERENCES Platos(Id),
    CONSTRAINT FK_PedidoDetalle_Vino FOREIGN KEY (VinoId) REFERENCES Vinos(Id),
    CONSTRAINT CHK_PedidoDetalle_AlMenosUno CHECK (PlatoId IS NOT NULL OR VinoId IS NOT NULL)
);
GO

CREATE VECTOR INDEX IX_Plato_Embedding ON Platos (Embedding)
WITH (INDEX_TYPE = DISKANN, DISTANCE_METRIC = COSINE);
GO

CREATE VECTOR INDEX IX_Vino_Embedding ON Vinos (Embedding)
WITH (INDEX_TYPE = DISKANN, DISTANCE_METRIC = COSINE);
GO

CREATE INDEX IX_Plato_Categoria ON Platos(CategoriaId);
CREATE INDEX IX_Plato_Disponible ON Platos(Disponible);
CREATE INDEX IX_Vino_Disponible ON Vinos(Disponible);
CREATE INDEX IX_Pedido_Cliente ON Pedidos(ClienteId);
CREATE INDEX IX_PedidoDetalle_Pedido ON PedidoDetalle(PedidoId);
CREATE INDEX IX_Maridaje_Plato ON Maridajes(PlatoId);
CREATE INDEX IX_Maridaje_Vino ON Maridajes(VinoId);
GO

PRINT 'Base de datos RestauranteDB creada exitosamente con soporte VECTOR.';
