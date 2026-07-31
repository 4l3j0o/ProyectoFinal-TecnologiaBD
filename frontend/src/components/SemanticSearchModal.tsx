import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles, X, Utensils, Wine, Plus, Loader2 } from 'lucide-react';
import { searchSemantic, getPlatoImageUrl, getVinoImageUrl } from '@/services/api';
import { SemanticSearchResult } from '@/types';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

interface SemanticSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
}

export const SemanticSearchModal: React.FC<SemanticSearchModalProps> = ({
  isOpen,
  onClose,
  initialQuery = '',
}) => {
  const [texto, setTexto] = useState(initialQuery);
  const [queryEjecutado, setQueryEjecutado] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  const [resultados, setResultados] = useState<{ platos: SemanticSearchResult[]; vinos: SemanticSearchResult[] }>({
    platos: [],
    vinos: [],
  });

  const { addItem } = useCart();
  const navigate = useNavigate();

  const sugerenciasEjemplo = [
    'sopa caliente de maní',
    'fricase con maíz y ají',
    'plato fuerte con carne de res',
    'vino tarijeño para acompañar carne',
    'postre dulce con miel',
    'algo vegetariano con quinua',
  ];

  useEffect(() => {
    if (initialQuery) {
      setTexto(initialQuery);
      ejecutarBusqueda(initialQuery);
    }
  }, [initialQuery]);

  const ejecutarBusqueda = async (queryTexto: string) => {
    if (!queryTexto.trim()) return;
    setLoading(true);
    setQueryEjecutado(queryTexto);
    try {
      const res = await searchSemantic(queryTexto.trim(), 8);
      setResultados({ platos: res.platos, vinos: res.vinos });
    } catch (err) {
      console.error(err);
      toast.error('Error al consultar el motor de búsqueda semántica.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    ejecutarBusqueda(texto);
  };

  const handleSugerenciaClick = (sugerencia: string) => {
    setTexto(sugerencia);
    ejecutarBusqueda(sugerencia);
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
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50"
          />

          {}
          <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-10 flex items-start justify-center pt-16 sm:pt-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="w-full max-w-4xl bg-dark-900 border border-gold-500/30 rounded-3xl shadow-2xl shadow-gold-500/10 overflow-hidden flex flex-col max-h-[85vh]"
            >
              {}
              <div className="p-4 sm:p-6 border-b border-gold-500/10 bg-dark-950 relative">
                <form onSubmit={handleSubmit} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    value={texto}
                    onChange={e => setTexto(e.target.value)}
                    autoFocus
                    placeholder="Escribe tu antojo. Ej: 'sopa de maní caliente' o 'vino tarijeño para carne'..."
                    className="w-full bg-transparent text-white placeholder-amber-200/30 text-sm sm:text-base focus:outline-none font-sans"
                  />
                  <button
                    type="submit"
                    disabled={loading || !texto.trim()}
                    className="px-5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-dark-900 font-bold text-xs uppercase tracking-widest transition-all shrink-0 disabled:opacity-40 flex items-center gap-2"
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                    <span className="hidden sm:inline">Buscar IA</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="p-2 text-amber-200/60 hover:text-white transition-colors rounded-lg hover:bg-white/5 shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </form>

                {}
                <div className="mt-3 flex flex-wrap items-center gap-2 pt-2 border-t border-gold-500/10">
                  <span className="text-[10px] uppercase tracking-wider text-gold-500 font-bold">
                    Prueba búsquedas IA:
                  </span>
                  {sugerenciasEjemplo.map(sug => (
                    <button
                      key={sug}
                      onClick={() => handleSugerenciaClick(sug)}
                      className="text-xs px-2.5 py-1 rounded-full bg-dark-800 hover:bg-gold-500/20 text-amber-100/70 hover:text-gold-400 border border-gold-500/20 transition-colors"
                    >
                      "{sug}"
                    </button>
                  ))}
                </div>
              </div>

              {}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {loading ? (
                  <div className="py-20 text-center space-y-3">
                    <Loader2 className="w-10 h-10 text-gold-400 animate-spin mx-auto" />
                    <p className="text-xs font-mono text-gold-400 tracking-widest uppercase">
                      Buscando vectores semánticos en SQL Server 2025...
                    </p>
                  </div>
                ) : !queryEjecutado ? (
                  <div className="py-16 text-center space-y-3">
                    <Sparkles className="w-12 h-12 text-gold-500/40 mx-auto" />
                    <h4 className="font-andean text-lg text-white font-bold">Búsqueda Semántica Vectorial</h4>
                    <p className="text-xs text-amber-200/50 font-light max-w-md mx-auto">
                      Escribe tus antojos o frases completas. Nuestra IA analizará los ingredientes y descripciones para recomendarte los platos y vinos ideales.
                    </p>
                  </div>
                ) : resultados.platos.length === 0 && resultados.vinos.length === 0 ? (
                  <div className="py-16 text-center space-y-2">
                    <h4 className="font-andean text-lg text-white font-bold">Sin coincidencias semánticas</h4>
                    <p className="text-xs text-amber-200/50">Intenta reformular la frase con otras palabras.</p>
                  </div>
                ) : (
                  <div className="space-y-8">
                    <div className="flex items-center justify-between border-b border-gold-500/10 pb-3">
                      <span className="text-xs text-amber-200/50 uppercase tracking-widest">
                        Coincidencias para: <span className="text-gold-400 font-semibold font-serif">"{queryEjecutado}"</span>
                      </span>
                      <span className="text-xs text-amber-200/40 font-mono">
                        {resultados.platos.length + resultados.vinos.length} resultados
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[...resultados.platos, ...resultados.vinos].map(item => {
                        const isPlato = item.tipo === 'Plato';
                        const imgUrl = isPlato
                          ? getPlatoImageUrl(item.nombre, item.imagenUrl)
                          : getVinoImageUrl(item.categoria, item.imagenUrl);

                        const similarityPercent = Math.max(0, Math.min(100, (1 - item.score) * 100)).toFixed(1);

                        return (
                          <div
                            key={`${item.tipo}-${item.id}`}
                            className="p-3.5 rounded-2xl bg-dark-800/80 border border-gold-500/10 hover:border-gold-500/40 transition-all flex gap-4 items-center group"
                          >
                            <img
                              src={imgUrl}
                              alt={item.nombre}
                              className="w-20 h-20 rounded-xl object-cover bg-dark-900 shrink-0 border border-gold-500/20"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-gold-500/10 text-gold-400 border border-gold-500/30 flex items-center gap-1">
                                  {isPlato ? <Utensils className="w-2.5 h-2.5" /> : <Wine className="w-2.5 h-2.5" />}
                                  {item.tipo}
                                </span>
                                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/30">
                                  {similarityPercent}% Match
                                </span>
                              </div>

                              <h5 className="font-serif text-sm font-semibold text-white truncate">{item.nombre}</h5>
                              <p className="text-xs text-amber-200/50 line-clamp-1 font-light">{item.descripcion}</p>

                              <div className="flex items-center justify-between pt-2 mt-1 border-t border-gold-500/10">
                                <span className="font-andean text-sm font-bold text-gold-400">Bs. {item.precio.toFixed(2)}</span>

                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => {
                                      onClose();
                                      navigate(isPlato ? `/platos/${item.id}` : `/vinos/${item.id}`);
                                    }}
                                    className="text-[11px] text-amber-200/60 hover:text-white px-2.5 py-1 rounded-lg bg-dark-900"
                                  >
                                    Ver Ficha
                                  </button>

                                  <button
                                    onClick={() => {
                                      addItem({
                                        type: isPlato ? 'plato' : 'vino',
                                        itemId: item.id,
                                        nombre: item.nombre,
                                        precio: item.precio,
                                        imagenUrl: item.imagenUrl,
                                      });
                                      toast.success(`Añadido: ${item.nombre}`);
                                    }}
                                    className="text-[11px] font-bold text-dark-900 bg-gold-500 hover:bg-gold-400 px-3 py-1 rounded-lg flex items-center gap-1 transition-colors"
                                  >
                                    <Plus className="w-3 h-3" />
                                    <span>Pedir</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
