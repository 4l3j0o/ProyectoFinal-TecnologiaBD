import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Sparkles, Search, Plus, Utensils, Wine } from 'lucide-react';
import { searchSemantic, getPlatoImageUrl, getVinoImageUrl } from '@/services/api';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const DescubrirPage: React.FC = () => {
  const [texto, setTexto] = useState('');
  const [queryActivo, setQueryActivo] = useState('');
  const { addItem } = useCart();

  const samplePrompts = [
    'sopa de maní bien caliente',
    'plato fuerte picante con carne',
    'silpancho con huevo y papa',
    'postre dulce con miel',
    'vino tarijeño para carne roja',
    'algo vegetariano con quinua',
  ];

  const { data, isLoading, isError } = useQuery({
    queryKey: ['semantic-search', queryActivo],
    queryFn: () => searchSemantic(queryActivo, 6),
    enabled: queryActivo.trim().length > 0,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (texto.trim().length > 0) {
      setQueryActivo(texto.trim());
    }
  };

  const handleSampleClick = (prompt: string) => {
    setTexto(prompt);
    setQueryActivo(prompt);
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="andean-divider w-24 mx-auto" />
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-semibold uppercase tracking-widest">
          <Sparkles className="w-4 h-4" />
          <span>Búsqueda Semántica Vectorial (SQL Server 2025 + Ollama)</span>
        </div>

        <h1 className="font-andean text-4xl sm:text-5xl text-white font-bold">
          Búsqueda Inteligente de Comida Boliviana
        </h1>

        <p className="text-xs sm:text-sm text-amber-100/60 font-light leading-relaxed">
          Describe lo que te apetece en tus propias palabras. Nuestra IA convierte tu texto en un vector de 768 dimensiones para encontrar los platos y vinos bolivianos más parecidos.
        </p>
      </div>

      {}
      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSearch} className="relative group">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-gold-500/30 via-gold-500/10 to-gold-500/30 blur opacity-75 group-hover:opacity-100 transition duration-500" />
          <div className="relative flex items-center bg-dark-800 rounded-2xl border border-gold-500/20 overflow-hidden">
            <Search className="w-5 h-5 text-gold-500 ml-4 shrink-0" />
            <input
              type="text"
              value={texto}
              onChange={e => setTexto(e.target.value)}
              placeholder="Ej. 'sopa de maní caliente' o 'plato fuerte picante con papa'..."
              className="w-full px-4 py-4 bg-transparent text-white placeholder-amber-200/30 text-sm focus:outline-none"
            />
            <button
              type="submit"
              disabled={isLoading || !texto.trim()}
              className="mr-2 px-6 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-dark-900 font-bold text-xs uppercase tracking-widest transition-all disabled:opacity-50"
            >
              {isLoading ? 'Buscando...' : 'Buscar IA'}
            </button>
          </div>
        </form>

        {}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="text-[11px] text-amber-200/50 font-light mr-1">Sugerencias:</span>
          {samplePrompts.map(prompt => (
            <button
              key={prompt}
              onClick={() => handleSampleClick(prompt)}
              className="text-xs px-3 py-1 rounded-full bg-dark-800/80 hover:bg-gold-500/20 hover:text-gold-400 border border-gold-500/20 text-amber-100/70 transition-colors"
            >
              "{prompt}"
            </button>
          ))}
        </div>
      </div>

      {}
      {isLoading && (
        <div className="text-center py-16 space-y-4">
          <div className="w-12 h-12 rounded-full border-2 border-gold-500 border-t-transparent animate-spin mx-auto" />
          <p className="text-xs text-gold-400 font-mono tracking-widest uppercase animate-pulse">
            Calculando Similitud Coseno en SQL Server 2025...
          </p>
        </div>
      )}

      {isError && (
        <div className="text-center py-12 text-red-400 text-xs">
          Ocurrió un error al procesar la búsqueda semántica. Verifica que Ollama y SQL Server estén en ejecución.
        </div>
      )}

      {data && (
        <div className="space-y-12">
          <div className="flex items-center justify-between border-b border-gold-500/10 pb-4">
            <span className="text-xs uppercase tracking-widest text-amber-200/50">
              Resultados para: <span className="text-gold-400 font-semibold font-serif">"{data.textoBuscado}"</span>
            </span>
            <span className="text-xs text-amber-200/40 font-mono">{data.totalResultados} coincidencias</span>
          </div>

          {}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...data.platos, ...data.vinos].map(item => {
              const isPlato = item.tipo === 'Plato';
              const imgUrl = isPlato
                ? getPlatoImageUrl(item.nombre, item.imagenUrl)
                : getVinoImageUrl(item.categoria, item.imagenUrl);

              const similarityPercent = Math.max(0, Math.min(100, (1 - item.score) * 100)).toFixed(1);

              return (
                <motion.div
                  key={`${item.tipo}-${item.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card-andean group relative rounded-2xl bg-dark-800/80 border border-gold-500/10 hover:border-gold-500/40 transition-all duration-300 overflow-hidden flex flex-col h-full"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-dark-900">
                    <img
                      src={imgUrl}
                      alt={item.nombre}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-85 group-hover:brightness-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent opacity-90" />

                    {}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
                      <span className="text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full bg-dark-900/85 backdrop-blur-md text-gold-400 border border-gold-500/30 flex items-center gap-1">
                        {isPlato ? <Utensils className="w-3 h-3" /> : <Wine className="w-3 h-3" />}
                        {item.tipo}: {item.categoria}
                      </span>
                    </div>

                    {}
                    <div className="absolute top-3 right-3 z-10">
                      <span className="text-[11px] font-mono font-semibold text-emerald-400 bg-dark-950/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-emerald-500/40">
                        {similarityPercent}% Match
                      </span>
                    </div>

                    {}
                    <div className="absolute bottom-3 right-3 z-10">
                      <span className="font-andean text-base font-bold text-white bg-dark-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-gold-500/20">
                        Bs. {item.precio.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-serif text-base font-semibold text-white leading-snug mb-2">{item.nombre}</h3>
                      <p className="text-xs text-amber-100/50 line-clamp-2 leading-relaxed font-light">{item.descripcion}</p>
                    </div>

                    <div className="pt-2 flex items-center justify-between border-t border-gold-500/10">
                      <Link
                        to={isPlato ? `/platos/${item.id}` : `/vinos/${item.id}`}
                        className="text-xs uppercase tracking-wider text-amber-200/50 hover:text-gold-400 transition-colors"
                      >
                        Ver Detalle
                      </Link>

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
                        className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-gold-500/10 hover:bg-gold-500 text-gold-400 hover:text-dark-900 border border-gold-500/30 transition-all flex items-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Pedir</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
