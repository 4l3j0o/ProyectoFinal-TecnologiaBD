import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { Toaster } from 'sonner';

export const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-dark-900 text-gray-100 font-sans selection:bg-gold-500 selection:text-black">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#181818',
            color: '#FFFFFF',
            border: '1px solid rgba(200, 169, 106, 0.3)',
          },
        }}
      />
      <Navbar />
      <CartDrawer />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
