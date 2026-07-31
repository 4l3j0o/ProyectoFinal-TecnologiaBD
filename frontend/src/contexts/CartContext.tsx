import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { CartItem } from '@/types';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; cantidad: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'TOGGLE_CART' }
  | { type: 'SET_IS_OPEN'; payload: boolean };

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  totalItems: number;
  totalPrecio: number;
  addItem: (item: Omit<CartItem, 'id' | 'cantidad'> & { cantidad?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, cantidad: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  setIsOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'letoile_cart_v1';

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingIndex = state.items.findIndex(i => i.id === action.payload.id);
      if (existingIndex > -1) {
        const updated = [...state.items];
        updated[existingIndex].cantidad += action.payload.cantidad;
        return { ...state, items: updated, isOpen: true };
      }
      return { ...state, items: [...state.items, action.payload], isOpen: true };
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.id !== action.payload) };
    case 'UPDATE_QUANTITY': {
      if (action.payload.cantidad <= 0) {
        return { ...state, items: state.items.filter(i => i.id !== action.payload.id) };
      }
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.payload.id ? { ...i, cantidad: action.payload.cantidad } : i
        ),
      };
    }
    case 'CLEAR_CART':
      return { ...state, items: [] };
    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen };
    case 'SET_IS_OPEN':
      return { ...state, isOpen: action.payload };
    default:
      return state;
  }
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [], isOpen: false }, () => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      return saved ? { items: JSON.parse(saved), isOpen: false } : { items: [], isOpen: false };
    } catch {
      return { items: [], isOpen: false };
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state.items));
    } catch (e) {
      console.error('Error guardando el carrito en localStorage', e);
    }
  }, [state.items]);

  const totalItems = state.items.reduce((sum, i) => sum + i.cantidad, 0);
  const totalPrecio = state.items.reduce((sum, i) => sum + i.precio * i.cantidad, 0);

  const addItem = (item: Omit<CartItem, 'id' | 'cantidad'> & { cantidad?: number }) => {
    const id = `${item.type}-${item.itemId}`;
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        ...item,
        id,
        cantidad: item.cantidad ?? 1,
      },
    });
  };

  const removeItem = (id: string) => dispatch({ type: 'REMOVE_ITEM', payload: id });
  const updateQuantity = (id: string, cantidad: number) =>
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, cantidad } });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });
  const toggleCart = () => dispatch({ type: 'TOGGLE_CART' });
  const setIsOpen = (isOpen: boolean) => dispatch({ type: 'SET_IS_OPEN', payload: isOpen });

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        isOpen: state.isOpen,
        totalItems,
        totalPrecio,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        toggleCart,
        setIsOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart debe ser usado dentro de CartProvider');
  return context;
};
