import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CartProvider } from '@/contexts/CartContext';
import { MainLayout } from '@/layouts/MainLayout';
import { HomePage } from '@/pages/HomePage';
import { MenuPage } from '@/pages/MenuPage';
import { PlatoDetallePage } from '@/pages/PlatoDetallePage';
import { VinosPage } from '@/pages/VinosPage';
import { VinoDetallePage } from '@/pages/VinoDetallePage';
import { DescubrirPage } from '@/pages/DescubrirPage';
import { CarritoPage } from '@/pages/CarritoPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { ContactoPage } from '@/pages/ContactoPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5,
    },
  },
});

export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<HomePage />} />
              <Route path="menu" element={<MenuPage />} />
              <Route path="platos/:id" element={<PlatoDetallePage />} />
              <Route path="vinos" element={<VinosPage />} />
              <Route path="vinos/:id" element={<VinoDetallePage />} />
              <Route path="descubrir" element={<DescubrirPage />} />
              <Route path="carrito" element={<CarritoPage />} />
              <Route path="checkout" element={<CheckoutPage />} />
              <Route path="contacto" element={<ContactoPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </QueryClientProvider>
  );
};

export default App;
