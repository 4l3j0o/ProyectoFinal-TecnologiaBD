import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { getPlatoImageUrl, getVinoImageUrl } from '@/services/api';

export const CarritoPage: React.FC = () => {
  const { items, removeItem, updateQuantity, clearCart, totalPrecio, totalItems } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="pt-36 pb-24 max-w-xl mx-auto px-4 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-dark-800 border border-gold-500/20 flex items-center justify-center mx-auto text-gold-500/50">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h1 className="font-andean text-3xl text-white font-bold">Tu Pedido está Vacío</h1>
        <p className="text-xs text-amber-200/50 font-light leading-relaxed">
          Te invitamos a explorar nuestra carta gastronómica boliviana y selección de bebidas andinas.
        </p>
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest px-6 py-3.5 rounded-full bg-gold-500 text-dark-900 font-bold hover:bg-gold-400 transition-colors shadow-lg"
        >
          <span>Explorar la Carta</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="flex items-center justify-between">
        <div>
          <div className="andean-divider w-20 mb-2" />
          <span className="text-xs uppercase tracking-[0.25em] text-gold-500 font-bold">Tu Selección</span>
          <h1 className="font-andean text-3xl sm:text-4xl text-white font-bold mt-1">Resumen del Pedido</h1>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-amber-200/50 hover:text-red-400 transition-colors flex items-center gap-1.5"
        >
          <Trash2 className="w-4 h-4" /> Vaciar Carrito
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {}
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => {
            const imgUrl = item.type === 'plato'
              ? getPlatoImageUrl(item.nombre, item.imagenUrl)
              : getVinoImageUrl(item.detallesExtra || 'Tinto', item.imagenUrl);

            return (
              <div
                key={item.id}
                className="p-4 sm:p-6 rounded-2xl bg-dark-800/80 border border-gold-500/10 flex flex-col sm:flex-row gap-4 sm:items-center justify-between"
              >
                <div className="flex gap-4 items-center">
                  <img
                    src={imgUrl}
                    alt={item.nombre}
                    className="w-20 h-20 rounded-xl object-cover bg-dark-900 border border-gold-500/20 shrink-0"
                  />
                  <div>
                    <span className="text-[10px] text-gold-500 uppercase tracking-widest font-semibold">
                      {item.type === 'plato' ? 'Plato' : 'Bebida'}
                    </span>
                    <h3 className="font-serif text-base font-semibold text-white">{item.nombre}</h3>
                    <p className="text-xs text-amber-200/50 font-serif">Bs. {item.precio.toFixed(2)} c/u</p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 pt-2 sm:pt-0 border-t sm:border-t-0 border-gold-500/10">
                  <div className="flex items-center gap-3 bg-dark-900 border border-gold-500/20 rounded-xl px-3 py-1.5">
                    <button
                      onClick={() => updateQuantity(item.id, item.cantidad - 1)}
                      className="text-amber-200/60 hover:text-white"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-semibold text-white w-6 text-center">{item.cantidad}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.cantidad + 1)}
                      className="text-amber-200/60 hover:text-white"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="font-andean text-lg font-bold text-gold-400 w-28 text-right">
                    Bs. {(item.precio * item.cantidad).toFixed(2)}
                  </span>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-amber-200/40 hover:text-red-400 transition-colors p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {}
        <div className="p-6 sm:p-8 rounded-3xl bg-dark-800 border border-gold-500/20 space-y-6 sticky top-28">
          <h2 className="font-andean text-xl text-white font-bold border-b border-gold-500/10 pb-4">
            Detalle de Cuenta
          </h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-amber-200/50 text-xs">
              <span>Subtotal ({totalItems} items)</span>
              <span>Bs. {totalPrecio.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-amber-200/50 text-xs">
              <span>Impuestos</span>
              <span>Incluidos</span>
            </div>
            <div className="flex justify-between text-amber-200/50 text-xs">
              <span>Servicio de Mesa</span>
              <span className="text-emerald-400">Gratuito</span>
            </div>
            <div className="flex justify-between text-lg font-andean text-white font-bold pt-3 border-t border-gold-500/10">
              <span>Total a Pagar</span>
              <span className="text-gold-400">Bs. {totalPrecio.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="w-full py-4 rounded-full bg-gold-500 hover:bg-gold-400 text-dark-900 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-xl shadow-gold-500/10 group"
          >
            <span>Continuar al Checkout</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
