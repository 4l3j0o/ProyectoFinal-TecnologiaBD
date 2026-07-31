USE RestauranteDB;
GO

INSERT INTO Categorias (Nombre, Descripcion) VALUES
('Sopas',         'Sopas y caldos tradicionales bolivianos, perfectos para entrar en calor'),
('Platos Fuertes','Platos principales de la cocina boliviana con sabores auténticos'),
('Postres',       'Dulces y postres típicos de Bolivia para finalizar la comida'),
('Vinos',         'Selección de vinos nacionales e importados maridados con nuestra carta'),
('Entradas',      'Aperitivos y entradas ligeras de la gastronomía boliviana');
GO

INSERT INTO Ingredientes (Nombre) VALUES
('Tomate'), ('Cebolla'), ('Ajo'), ('Pimiento'), ('Zanahoria'),
('Pollo'), ('Res'), ('Cerdo'), ('Pescado'), ('Mariscos'),
('Arroz'), ('Papa'), ('Maíz'), ('Chuño'), ('Oca'),
('Quinua'), ('Maní'), ('Charque'), ('Trigo'), ('Habas'),
('Lechuga'), ('Espinaca'), ('Queso'), ('Huevo'), ('Leche'),
('Mantequilla'), ('Harina'), ('Azúcar'), ('Chocolate'), ('Canela'),
('Clavo de olor'), ('Anís'), ('Comino'), ('Orégano'), ('Culantro'),
('Llajhua'), ('Chicha de maíz'), ('Miel'), ('Naranja'), ('Limón'),
('Papalisa'), ('Carne de conejo'), ('Trucha'), ('Sultana'), ('Camote'),
('Locoto'), ('Achiote'), ('Mote'), ('Yuca'), ('Durazno');
GO

INSERT INTO Platos (Nombre, CategoriaId, Descripcion, Precio, EsVegetariano, EsVegano, Picante, Disponible) VALUES

('Sopa de Maní',          1, 'Cremosa sopa de maní tostado con papas, chuño, zanahoria, fideos y trozos de pollo o res. Un clásico indiscutible de la cocina boliviana, reconfortante y nutritiva.',
 35.00, 0, 0, 0, 1),

('Fricase Paceño',        1, 'Tradicional sopa blanca de La Paz elaborada con costillas y piernas de cerdo cocidas en caldo especiado con maíz blanco (mote), chuño y ají amarillo. Se sirve con pan.',
 42.00, 0, 0, 0, 1),

('Chairo Altiplánico',    1, 'Sopa andina de consistencia espesa con chuño, papas, carne de res, charque, zanahoria, habas, trigo y hierbabuena. Típica de Oruro y La Paz.',
 38.00, 0, 0, 0, 1),

('Sopa de Quinua',        1, 'Deliciosa sopa andina elaborada con quinua real, papa, cebolla, zanahoria y queso fresco. Nutritiva, vegetariana y llena de sabor serrano.',
 30.00, 1, 0, 0, 1),

('Lawa de Maíz',          1, 'Sopa espesa de maíz molido con papa, habas y trozos de carne de res. Plato típico de los valles bolivianos, muy apreciado en los días fríos.',
 32.00, 0, 0, 0, 1),

('Caldillo de Trucha',    1, 'Caldo liviano y aromático de trucha del lago Titicaca con papa, cebolla, tomate, perejil y un toque de locoto. Especialidad del altiplano paceño.',
 45.00, 0, 0, 1, 1),

('Sopa de Papalisa',      1, 'Sopa andina elaborada con papalisa (ulluco), un tubérculo nativo de los Andes, combinado con carne de res, papa y hierbas aromáticas. Sabor único e inigualable.',
 34.00, 0, 0, 0, 1),

('Silpancho Cochabambino', 2, 'Plato emblemático de Cochabamba: carne de res aplastada y empanizada frita, servida sobre arroz blanco y papas cocidas, cubierta con huevo estrellado, tomate, cebolla y llajhua.',
 55.00, 0, 0, 0, 1),

('Pique Macho',            2, 'Contundente plato de carne de res y salchichas cortadas en trozos, salteadas con papa frita, pimiento, tomate, cebolla, locoto y huevo duro. Servido directamente en la fuente.',
 65.00, 0, 0, 1, 1),

('Majadito Beniano',       2, 'Arroz seco elaborado con charque (carne deshidratada) de res o pollo, sazonado con cebolla, tomate y comino. Plato típico del departamento del Beni. Se sirve con huevo frito.',
 50.00, 0, 0, 0, 1),

('Chicharrón de Cerdo',    2, 'Trozos de cerdo fritos en su propia grasa hasta quedar dorados y crujientes. Servido con mote (maíz cocido), ensalada de cebolla y tomate, y llajhua picante. Plato de los domingos en Bolivia.',
 60.00, 0, 0, 0, 1),

('Trucha a la Plancha',    2, 'Trucha fresca del lago Titicaca, cocinada a la plancha con aceite, ajo, limón y hierbas andinas. Acompañada de papa cocida, arroz y ensalada fresca. Plato bandera del altiplano.',
 70.00, 0, 0, 0, 1),

('Ají de Papalisa',        2, 'Guiso andino de papalisa con carne de res, ají amarillo molido, cebolla, tomate y papa cocida. Plato de profundo sabor y color que evoca la tradición culinaria del altiplano boliviano.',
 48.00, 1, 0, 0, 1),

('Anticucho de Corazón',   2, 'Trozos de corazón de res marinados en ají panca, vinagre, comino y orégano, ensartados en palitos y asados a la brasa. Acompañados de papa y mote con llajhua. Plato festivo boliviano.',
 45.00, 0, 0, 1, 1),

('Relleno de Papa',        2, 'Papa grande hervida, vaciada y rellena con carne molida de res sazonada con cebolla, tomate, locoto, pasas y huevo duro. Rebozada y frita hasta dorar. Acompañada de ensalada fresca.',
 40.00, 0, 0, 0, 1),

('Ají de Lengua',          2, 'Lengua de res cocida a fuego lento, cortada en finas láminas y bañada en salsa de ají amarillo con cebolla, tomate y papa. Plato festivo de la cocina boliviana.',
 58.00, 0, 0, 0, 1),

('Sopa Seca de Pollo',     2, 'Arroz cocido con caldo de pollo, cebolla, tomate y pimiento, sazonado con comino y orégano. Acompañado de pollo dorado, huevo y ensalada. Plato hogareño por excelencia en Bolivia.',
 45.00, 0, 0, 0, 1),

('Buñuelos con Miel',      3, 'Esponjosos buñuelos fritos de masa de harina con anís, servidos calientes y bañados en miel de caña. Postre típico de las festividades bolivianas, especialmente en Todos Santos.',
 22.00, 1, 0, 0, 1),

('Leche Asada',            3, 'Suave y cremoso postre de leche entera horneada con huevo, azúcar y vainilla hasta obtener una textura firme y dorada. Servido frío con un toque de canela molida.',
 20.00, 1, 0, 0, 1),

('Api con Pastel',         3, 'Bebida caliente de maíz morado (api) espesada con azúcar, canela y clavo de olor, acompañada de pastel frito de queso. Desayuno y postre tradicional boliviano.',
 18.00, 1, 0, 0, 1),

('Arroz con Leche',        3, 'Arroz cocido lentamente en leche con azúcar, canela y cáscara de naranja hasta lograr una cremosidad perfecta. Espolvoreado con canela molida. Postre clásico de toda Bolivia.',
 18.00, 1, 0, 0, 1),

('Gelatina de Durazno',    3, 'Refrescante gelatina casera de durazno cocido con azúcar y gelatina sin sabor, servida con crema de leche batida y trozos de durazno fresco. Postre típico de los valles.',
 16.00, 1, 0, 0, 1),

('Cuñapé',                 3, 'Pequeños panes de yuca con queso criollo horneados hasta quedar dorados y esponjosos por dentro. Especialidad del Oriente boliviano (Santa Cruz). Se sirven tibios.',
 15.00, 1, 0, 0, 1),

('Torta de Quinua',        3, 'Esponjosa torta húmeda elaborada con harina de quinua real, huevos, azúcar, mantequilla y un glaseado de miel con canela. Postre andino nutritivo y delicioso.',
 25.00, 1, 0, 0, 1),

('Empanadas de Manzana',   3, 'Empanadas horneadas rellenas de compota de manzana con azúcar, canela y clavo de olor. Masa crujiente espolvoreada con azúcar impalpable. Postre artesanal de los valles bolivianos.',
 20.00, 1, 0, 0, 1);
GO

INSERT INTO PlatoIngredientes (PlatoId, IngredienteId) VALUES

(1, 17), (1, 6),  (1, 12), (1, 14), (1, 5),  (1, 2),

(2, 8),  (2, 48), (2, 14), (2, 46), (2, 2),  (2, 34),

(3, 14), (3, 18), (3, 7),  (3, 12), (3, 5),  (3, 20), (3, 19),

(4, 16), (4, 12), (4, 2),  (4, 5),  (4, 23),

(5, 13), (5, 12), (5, 20), (5, 7),  (5, 2),

(6, 43), (6, 12), (6, 2),  (6, 1),  (6, 35), (6, 46),

(7, 41), (7, 7),  (7, 12), (7, 34), (7, 2),

(8, 7),  (8, 12), (8, 11), (8, 24), (8, 1),  (8, 2),  (8, 36),

(9, 7),  (9, 12), (9, 4),  (9, 1),  (9, 2),  (9, 46), (9, 24),

(10, 18),(10, 11),(10, 2), (10, 1), (10, 33),

(11, 8), (11, 48),(11, 2), (11, 1), (11, 36),

(12, 43),(12, 3), (12, 40),(12, 11),(12, 21), (12, 34),

(13, 41),(13, 7), (13, 46),(13, 2), (13, 1),  (13, 12),

(14, 7), (14, 46),(14, 37),(14, 33),(14, 34), (14, 12),(14, 48),

(15, 12),(15, 7), (15, 2), (15, 1), (15, 44), (15, 24),(15, 46),

(16, 7), (16, 46),(16, 2), (16, 1), (16, 12),

(17, 6), (17, 11),(17, 2), (17, 1), (17, 4),  (17, 33),(17, 34),

(18, 27),(18, 32),(18, 38),(18, 28),(18, 25),

(19, 25),(19, 28),(19, 24),(19, 26),

(20, 13),(20, 30),(20, 31),(20, 28),(20, 23),

(21, 11),(21, 25),(21, 28),(21, 30),(21, 39),

(22, 50),(22, 28),(22, 25),

(23, 49),(23, 23),(23, 24),

(24, 16),(24, 27),(24, 28),(24, 26),(24, 24),(24, 38),

(25, 27),(25, 28),(25, 30),(25, 31),(25, 26);
GO

INSERT INTO Vinos (Nombre, Tipo, Bodega, Anio, Descripcion, Precio, Disponible) VALUES
('Kohlberg Tannat',       'Tinto',     'Bodegas Kohlberg (Tarija)',    2021, 'Tannat boliviano de Tarija con notas de fruta negra madura, ciruela y un toque ahumado. Taninos firmes y final largo. Excelente con carnes rojas y anticuchos.',  150.00, 1),
('Campos de Solana Malbec','Tinto',    'Campos de Solana (Tarija)',    2020, 'Malbec tarijeño con aromas de mora, cereza y especias dulces. Cuerpo medio, taninos suaves y acidez equilibrada. Ideal para acompañar platos fuertes bolivianos.', 130.00, 1),
('Aranjuez Cabernet',     'Tinto',     'Bodega Aranjuez (Cinti)',      2019, 'Cabernet Sauvignon del Valle de Cinti con notas de cassis, tabaco y cuero. Estructura elegante y final persistente. Marida perfectamente con chicharrón de cerdo.', 140.00, 1),
('Kuhlmann Singani Seco', 'Blanco',    'Casa Kuhlmann (Tarija)',       2022, 'Vino blanco seco producido de uva moscatel de Alejandría en Tarija. Aromas florales y cítricos, acidez vibrante. Ideal con trucha del Titicaca.',               100.00, 1),
('Santa Ana Torrontés',   'Blanco',    'Bodega Santa Ana (Tarija)',    2022, 'Torrontés boliviano aromático con notas de jazmín, durazno y manzana verde. Fresco y ligero, perfecto para sopas y platos de quinua.',                             110.00, 1),
('Concepción Rosado',     'Rosado',    'Viñas de Concepción (Tarija)', 2022, 'Rosado boliviano con aromas de fresa, frambuesa y toque floral. Seco, fresco y de fácil beber. Perfecto para anticuchos y platos con ají.',                        120.00, 1),
('Chardonnay Valle Alto', 'Blanco',    'Valle Alto Wines (Tarija)',    2021, 'Chardonnay tarijeño con carácter frutal y notas de vainilla, manzana y cítricos. Sin paso por barrica, fresco y versátil con carnes blancas y trucha.',             120.00, 1),
('Malbec Gran Reserva',   'Tinto',     'Kohlberg Gran Reserva',       2019, 'La expresión más compleja de Kohlberg. 18 meses en barrica de roble francés. Notas de ciruelas secas, tabaco, chocolate oscuro y especias. Para ocasiones especiales.', 220.00, 1),
('Cava Premium Bolivia',  'Espumoso',  'Bodega Nativa (Tarija)',       2022, 'Espumoso boliviano método tradicional con burbujas finas y persistentes. Aromas de brioche, manzana verde y limón. Ideal para brindar y maridar postres.',          180.00, 1),
('Singani Don Benjamín',  'Espumoso',  'Casa Real Singani',           NULL,  'El singani boliviano más reconocido internacionalmente. Destilado de uva moscatel de altura (3500 m). Aroma floral intenso, limpio y suave. Se sirve frío o en cóctel.',200.00, 1);
GO

INSERT INTO Maridajes (PlatoId, VinoId, Puntuacion, Origen) VALUES
(8,  1, 9.0, 'Sommelier'),
(9,  3, 9.0, 'Sommelier'),
(11, 1, 9.0, 'Sommelier'),
(12, 4, 9.0, 'Sommelier'),
(12, 7, 8.5, 'Sommelier'),
(14, 6, 8.5, 'Sommelier'),
(14, 2, 8.0, 'Sommelier'),
(16, 3, 8.5, 'Sommelier'),
(17, 5, 8.0, 'Sommelier'),
(6,  5, 8.5, 'Sommelier'),
(1,  5, 7.5, 'Sommelier'),
(18, 9, 8.0, 'Sommelier'),
(24, 9, 8.5, 'Sommelier'),
(10, 7, 8.0, 'Sommelier'),
(13, 6, 8.0, 'Sommelier');
GO

INSERT INTO Clientes (Nombre, Email) VALUES
('Juan Mamani',     'juan.mamani@email.com'),
('María Quispe',    'maria.quispe@email.com'),
('Carlos Flores',   'carlos.flores@email.com'),
('Ana Condori',     'ana.condori@email.com'),
('Roberto Vargas',  'roberto.vargas@email.com');
GO

INSERT INTO Pedidos (ClienteId, Fecha, Estado) VALUES
(1, DATEADD(hour, -2,  GETDATE()), 'Completado'),
(2, DATEADD(hour, -5,  GETDATE()), 'Completado'),
(3, DATEADD(hour, -24, GETDATE()), 'Completado'),
(4, DATEADD(day,  -2,  GETDATE()), 'Completado'),
(1, DATEADD(day,  -3,  GETDATE()), 'Cancelado');
GO

INSERT INTO PedidoDetalle (PedidoId, PlatoId, VinoId, Cantidad, PrecioUnitario) VALUES

(1, 2,  NULL, 1, 42.00),
(1, 18, NULL, 1, 22.00),
(1, NULL, 1,  1, 150.00),

(2, 4,  NULL, 1, 30.00),
(2, 24, NULL, 1, 25.00),
(2, NULL, 5,  1, 110.00),

(3, 8,  NULL, 1, 55.00),
(3, 19, NULL, 1, 20.00),
(3, NULL, 8,  1, 220.00),

(4, 9,  NULL, 2, 65.00),
(4, NULL, 3,  1, 140.00);
GO

PRINT 'Datos bolivianos insertados exitosamente. Precios en Bolivianos (Bs.)';
PRINT 'Platos: 7 sopas + 10 platos fuertes + 8 postres = 25 platos bolivianos.';
PRINT 'Vinos: 10 vinos (mayoría tarijeños y del Valle de Cinti).';
PRINT 'NOTA: Ejecute el script generate_embeddings.py para generar los vectores semanticos.';
