import axios from 'axios';
import {
  ApiResponse,
  PagedApiResponse,
  Categoria,
  PlatoList,
  PlatoDetalle,
  VinoList,
  VinoDetalle,
  Maridaje,
  SemanticSearchResponse,
  CreateClienteRequest,
  CreatePedidoRequest,
  PedidoResponse,
} from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

export const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

export const FALLBACK_DISH_IMAGES: Record<string, string> = {
  'Sopa de Tomate Asado': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
  'Sopa de Mariscos': 'https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?auto=format&fit=crop&w=800&q=80',
  'Crema de Champiñones': 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80',
  'Pollo al Limón': 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80',
  'Bife de Chorizo': 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80',
  'Salmón a la Parrilla': 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
  'Pasta Carbonara': 'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80',
  'Risotto de Setas': 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=800&q=80',
  'Tacos al Pastor': 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80',
  'Curry Vegetariano': 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=800&q=80',
  'Lasaña de Espinaca': 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=800&q=80',
  'Paella Valenciana': 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80',
  'Tiramisú': 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
  'Mousse de Chocolate': 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80',
  'Flan de Caramelo': 'https://images.unsplash.com/photo-1528975604071-b4dc52a2d18c?auto=format&fit=crop&w=800&q=80',
  'default': 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
};

export const FALLBACK_WINE_IMAGES: Record<string, string> = {
  'Tinto': 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
  'Blanco': 'https://images.unsplash.com/photo-1569919659476-f0852f6834b7?auto=format&fit=crop&w=800&q=80',
  'Rosado': 'https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?auto=format&fit=crop&w=800&q=80',
  'Espumoso': 'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&w=800&q=80',
  'default': 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
};

export function getPlatoImageUrl(nombre: string, customUrl?: string): string {
  if (customUrl && customUrl.trim().length > 0) return customUrl;
  return FALLBACK_DISH_IMAGES[nombre] || FALLBACK_DISH_IMAGES['default'];
}

export function getVinoImageUrl(tipo: string, customUrl?: string): string {
  if (customUrl && customUrl.trim().length > 0) return customUrl;
  return FALLBACK_WINE_IMAGES[tipo] || FALLBACK_WINE_IMAGES['default'];
}

export const getCategorias = async (): Promise<Categoria[]> => {
  const { data } = await api.get<ApiResponse<Categoria[]>>('/categorias');
  return data.data;
};

export const getPlatos = async (params?: Record<string, any>): Promise<PagedApiResponse<PlatoList>> => {
  const { data } = await api.get<PagedApiResponse<PlatoList>>('/platos', { params });
  return data;
};

export const getPlatoById = async (id: number): Promise<PlatoDetalle> => {
  const { data } = await api.get<ApiResponse<PlatoDetalle>>(`/platos/${id}`);
  return data.data;
};

export const getPlatosDestacados = async (cantidad = 6): Promise<PlatoList[]> => {
  const { data } = await api.get<ApiResponse<PlatoList[]>>(`/platos/destacados`, { params: { cantidad } });
  return data.data;
};

export const getVinos = async (params?: Record<string, any>): Promise<PagedApiResponse<VinoList>> => {
  const { data } = await api.get<PagedApiResponse<VinoList>>('/vinos', { params });
  return data;
};

export const getVinoById = async (id: number): Promise<VinoDetalle> => {
  const { data } = await api.get<ApiResponse<VinoDetalle>>(`/vinos/${id}`);
  return data.data;
};

export const getVinosDestacados = async (cantidad = 4): Promise<VinoList[]> => {
  const { data } = await api.get<ApiResponse<VinoList[]>>(`/vinos/destacados`, { params: { cantidad } });
  return data.data;
};

export const getVinoTipos = async (): Promise<string[]> => {
  const { data } = await api.get<ApiResponse<string[]>>('/vinos/tipos');
  return data.data;
};

export const getMaridajesByPlato = async (platoId: number): Promise<Maridaje[]> => {
  const { data } = await api.get<ApiResponse<Maridaje[]>>(`/maridajes/${platoId}`);
  return data.data;
};

export const searchSemantic = async (texto: string, topK = 6, tipo?: string): Promise<SemanticSearchResponse> => {
  const { data } = await api.post<ApiResponse<SemanticSearchResponse>>('/semantic/search', {
    texto,
    topK,
    tipo,
  });
  return data.data;
};

export const createCliente = async (cliente: CreateClienteRequest) => {
  const { data } = await api.post<ApiResponse<{ id: number; nombre: string; email: string }>>('/clientes', cliente);
  return data.data;
};

export const createPedido = async (pedido: CreatePedidoRequest): Promise<PedidoResponse> => {
  const { data } = await api.post<ApiResponse<PedidoResponse>>('/pedidos', pedido);
  return data.data;
};
