export interface Categoria {
  id: number;
  nombre: string;
  descripcion?: string;
  totalPlatos: number;
}

export interface Ingrediente {
  id: number;
  nombre: string;
}

export interface PlatoList {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  esVegetariano: boolean;
  esVegano: boolean;
  picante: boolean;
  disponible: boolean;
  imagenUrl?: string;
  categoria: string;
  categoriaId: number;
}

export interface MaridajeVino {
  vinoId: number;
  nombre: string;
  tipo: string;
  bodega: string;
  anio?: number;
  precio: number;
  imagenUrl?: string;
  puntuacion?: number;
  origen?: string;
}

export interface VinoSimilar {
  id: number;
  nombre: string;
  tipo: string;
  bodega: string;
  precio: number;
  imagenUrl?: string;
  score: number;
}

export interface PlatoDetalle {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  esVegetariano: boolean;
  esVegano: boolean;
  picante: boolean;
  disponible: boolean;
  imagenUrl?: string;
  fechaCreacion: string;
  categoria: Categoria;
  ingredientes: Ingrediente[];
  maridajesSommelier: MaridajeVino[];
  maridajesSemanticos: VinoSimilar[];
}

export interface VinoList {
  id: number;
  nombre: string;
  tipo: string;
  bodega: string;
  anio?: number;
  descripcion: string;
  precio: number;
  disponible: boolean;
  imagenUrl?: string;
}

export interface VinoDetalle {
  id: number;
  nombre: string;
  tipo: string;
  bodega: string;
  anio?: number;
  descripcion: string;
  precio: number;
  disponible: boolean;
  imagenUrl?: string;
  fechaCreacion: string;
}

export interface Maridaje {
  id: number;
  platoId: number;
  platoNombre: string;
  vinoId: number;
  vinoNombre: string;
  vinoTipo: string;
  vinoBodega: string;
  vinoAnio?: number;
  vinoPrecio: number;
  vinoImagenUrl?: string;
  puntuacion?: number;
  origen?: string;
}

export interface SemanticSearchResult {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagenUrl?: string;
  categoria: string;
  score: number;
  tipo: 'Plato' | 'Vino';
}

export interface SemanticSearchResponse {
  textoBuscado: string;
  platos: SemanticSearchResult[];
  vinos: SemanticSearchResult[];
  totalResultados: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  errors?: string[];
}

export interface PaginationMeta {
  totalItems: number;
  pagina: number;
  tamanioPagina: number;
  totalPaginas: number;
  tienePaginaSiguiente: boolean;
  tienePaginaAnterior: boolean;
}

export interface PagedApiResponse<T> {
  success: boolean;
  message?: string;
  data: T[];
  pagination: PaginationMeta;
}

export interface CartItem {
  id: string;
  type: 'plato' | 'vino';
  itemId: number;
  nombre: string;
  precio: number;
  imagenUrl?: string;
  cantidad: number;
  detallesExtra?: string;
}

export interface CreateClienteRequest {
  nombre: string;
  email: string;
}

export interface CreatePedidoDetalleRequest {
  platoId?: number;
  vinoId?: number;
  cantidad: number;
}

export interface CreatePedidoRequest {
  clienteId: number;
  detalles: CreatePedidoDetalleRequest[];
}

export interface PedidoDetalleResponse {
  id: number;
  platoId?: number;
  platoNombre?: string;
  vinoId?: number;
  vinoNombre?: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface PedidoResponse {
  id: number;
  clienteId: number;
  clienteNombre: string;
  clienteEmail: string;
  fecha: string;
  estado: string;
  total: number;
  detalles: PedidoDetalleResponse[];
}
