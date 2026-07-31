import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { getPlatoImageUrl, getVinoImageUrl } from '@/services/api';

export const CartDrawer: React.FC = () => {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, totalPrecio, totalItems } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    setIsOpen(false);
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />

          {}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[420px] bg-dark-900 border-l border-gold-500/20 shadow-2xl z-50 flex flex-col"
          >
            {}
            <div className="p-6 border-b border-gold-500/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4 text-gold-400" />
                </div>
                <div>
                  <h3 className="font-andean text-lg text-white font-bold">Tu Pedido</h3>
                  <p className="text-xs text-amber-200/50">{totalItems} {totalItems === 1 ? 'item' : 'items'}</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-white/5 text-amber-200/60 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-8">
                  <div className="w-16 h-16 rounded-full bg-dark-800 flex items-center justify-center mb-4 text-gold-500/40">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h4 className="font-andean text-lg text-amber-100 font-medium mb-1">Tu pedido está vacío</h4>
                  <p className="text-xs text-amber-200/40 max-w-[200px] mb-6">
                    Explora nuestra carta boliviana y selecciona tus platos y bebidas preferidos.
                  </p>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      navigate('/menu');
                    }}
                    className="text-xs uppercase tracking-widest px-5 py-2.5 rounded-full bg-gold-500 text-dark-900 font-bold hover:bg-gold-400 transition-colors"
                  >
                    Ver Menú
                  </button>
                </div>
              ) : (
                items.map(item => {
                  const imgUrl = item.type === 'plato'
                    ? getPlatoImageUrl(item.nombre, item.imagenUrl)
                    : getVinoImageUrl(item.detallesExtra || 'Tinto', item.imagenUrl);

                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="p-3.5 rounded-xl bg-dark-800/80 border border-gold-500/10 flex gap-3 items-center group"
                    >
                      <img
                        src={imgUrl}
                        alt={item.nombre}
                        className="w-16 h-16 rounded-lg object-cover shrink-0 bg-dark-900 border border-gold-500/20"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h5 className="font-serif text-sm font-medium text-white truncate">{item.nombre}</h5>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-amber-200/40 hover:text-red-400 transition-colors p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="inline-block text-[10px] text-gold-500/80 uppercase tracking-wider mb-2">
                          {item.type === 'plato' ? 'Plato' : 'Bebida'}
                        </span>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 bg-dark-900 border border-gold-500/20 rounded-lg px-2 py-0.5">
                            <button
                              onClick={() => updateQuantity(item.id, item.cantidad - 1)}
                              className="text-amber-200/60 hover:text-white transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-semibold text-white w-4 text-center">{item.cantidad}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.cantidad + 1)}
                              className="text-amber-200/60 hover:text-white transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-gold-400 font-andean">
                            Bs. {(item.precio * item.cantidad).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {}
            {items.length > 0 && (
              <div className="p-6 border-t border-gold-500/10 bg-dark-950 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-amber-200/50 text-xs">
                    <span>Subtotal</span>
                    <span>Bs. {totalPrecio.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-amber-200/50 text-xs">
                    <span>Impuestos</span>
                    <span>Incluidos</span>
                  </div>
                  <div className="flex justify-between text-base font-andean text-white font-bold pt-2 border-t border-gold-500/10">
                    <span>Total</span>
                    <span className="text-gold-400">Bs. {totalPrecio.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full py-3.5 rounded-full bg-gold-500 hover:bg-gold-400 text-dark-900 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-lg shadow-gold-500/10 group"
                >
                  <span>Confirmar Pedido</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
