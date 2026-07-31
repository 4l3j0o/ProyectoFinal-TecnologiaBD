import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Sparkles, UtensilsCrossed, Wine, Search, Phone } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { motion } from 'framer-motion';
import { SemanticSearchModal } from '@/components/SemanticSearchModal';

export const Navbar: React.FC = () => {
  const { totalItems, toggleCart } = useCart();
  const [scrolled, setScrolled]   = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio',    path: '/' },
    { name: 'Menú',      path: '/menu',      icon: UtensilsCrossed },
    { name: 'Bebidas',   path: '/vinos',     icon: Wine },
    { name: 'Descubrir IA', path: '/descubrir', icon: Sparkles, highlight: true },
    { name: 'Contacto', path: '/contacto',   icon: Phone },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-dark-900/95 backdrop-blur-md border-b border-gold-500/20 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        {}
        <div className="absolute top-0 left-0 right-0 h-0.5 andean-divider" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 rounded-full border-2 border-gold-500/60 flex items-center justify-center bg-dark-800/90 group-hover:border-gold-400 transition-colors overflow-hidden">
              {}
              <div className="absolute inset-0 wiphala-accent opacity-20" />
              <span className="font-andean text-gold-400 text-xl font-bold z-10">S</span>
            </div>
            <div>
              <span className="font-andean text-lg tracking-[0.15em] uppercase text-white font-bold">
                Sabor Andino
              </span>
              <span className="block text-[9px] tracking-[0.3em] text-gold-500 uppercase font-light">
                Cocina Boliviana · La Paz
              </span>
            </div>
          </Link>

          {}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map(link => {
              const isActive = location.pathname === link.path;
              const Icon = link.icon;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative text-sm font-medium transition-all flex items-center gap-1.5 ${
                    link.highlight
                      ? 'text-gold-400 hover:text-gold-300 font-semibold px-3.5 py-1.5 rounded-full border border-gold-500/40 bg-gold-500/10 hover:bg-gold-500/20'
                      : isActive
                      ? 'text-gold-400'
                      : 'text-amber-100/70 hover:text-white'
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {link.name}
                  {isActive && !link.highlight && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold-500 rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {}
          <div className="flex items-center gap-2">
            {}
            <button
              onClick={() => setSearchModalOpen(true)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-dark-800/90 border border-gold-500/20 hover:border-gold-500/60 text-amber-200/60 hover:text-white text-xs transition-all group"
            >
              <Search className="w-3.5 h-3.5 text-gold-500 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline">Busca: "sopa caliente"...</span>
              <span className="sm:hidden">Buscar</span>
              <span className="hidden md:inline-block px-1.5 py-0.5 rounded bg-dark-700 text-[10px] text-gold-400 border border-gold-500/20">
                ✨ IA
              </span>
            </button>

            {}
            <button
              onClick={toggleCart}
              className="relative p-2.5 rounded-full bg-dark-800 border border-gold-500/20 hover:border-gold-500/60 text-amber-200 hover:text-gold-400 transition-colors"
              aria-label="Pedido"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-bolivia-red text-white font-bold text-xs rounded-full flex items-center justify-center animate-pulse">
                  {totalItems}
                </span>
              )}
            </button>

            {}
            <button
              className="lg:hidden p-2.5 rounded-full bg-dark-800 border border-gold-500/20 text-amber-200"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span className={`block h-0.5 bg-current transition-all ${mobileOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
                <span className={`block h-0.5 bg-current transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
                <span className={`block h-0.5 bg-current transition-all ${mobileOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
              </div>
            </button>
          </div>
        </div>

        {}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden bg-dark-900/98 border-t border-gold-500/20 backdrop-blur-md"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map(link => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      link.highlight
                        ? 'bg-gold-500/10 text-gold-400 border border-gold-500/30'
                        : 'text-amber-100/70 hover:text-white hover:bg-dark-700/60'
                    }`}
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </header>

      <SemanticSearchModal isOpen={searchModalOpen} onClose={() => setSearchModalOpen(false)} />
    </>
  );
};
