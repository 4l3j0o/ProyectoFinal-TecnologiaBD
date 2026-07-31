import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Plus, Minus, Wine, Leaf, Flame, Sparkles, ArrowLeft, Award } from 'lucide-react';
import { getPlatoById, getPlatoImageUrl, getVinoImageUrl } from '@/services/api';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

export const PlatoDetallePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const platoId = Number(id);
  const { addItem } = useCart();
  const [cantidad, setCantidad] = useState(1);

  const { data: plato, isLoading, isError } = useQuery({
    queryKey: ['plato', platoId],
    queryFn: () => getPlatoById(platoId),
    enabled: !!platoId,
  });

  if (isLoading) {
    return (
      <div className="pt-36 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-pulse space-y-8">
        <div className="h-6 bg-dark-800 rounded w-32" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="aspect-[4/3] bg-dark-800 rounded-3xl" />
          <div className="space-y-6">
            <div className="h-10 bg-dark-800 rounded w-3/4" />
            <div className="h-4 bg-dark-800 rounded w-full" />
            <div className="h-4 bg-dark-800 rounded w-5/6" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !plato) {
    return (
      <div className="pt-36 pb-24 max-w-xl mx-auto px-4 text-center space-y-4">
        <h2 className="font-andean text-2xl text-white">Plato no encontrado</h2>
        <p className="text-xs text-amber-200/50">El plato solicitado no existe o no se encuentra disponible.</p>
        <Link
          to="/menu"
          className="inline-block text-xs uppercase tracking-widest px-5 py-2.5 rounded-full bg-gold-500 text-dark-900 font-bold"
        >
          Volver a la Carta
        </Link>
      </div>
    );
  }

  const imgUrl = getPlatoImageUrl(plato.nombre, plato.imagenUrl);

  const handleAddToCart = () => {
    addItem({
      type: 'plato',
      itemId: plato.id,
      nombre: plato.nombre,
      precio: plato.precio,
      imagenUrl: plato.imagenUrl,
      cantidad,
    });
    toast.success(`🍲 Añadido al pedido (${cantidad})`, {
      description: plato.nombre,
    });
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {}
      <Link
        to="/menu"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-amber-200/50 hover:text-gold-400 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Volver a la Carta</span>
      </Link>

      {}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {}
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-dark-800 border border-gold-500/20 shadow-2xl">
          <img src={imgUrl} alt={plato.nombre} className="w-full h-full object-cover" />
          <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
            <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-dark-900/90 backdrop-blur-md text-gold-400 border border-gold-500/30">
              {plato.categoria?.nombre}
            </span>
            {plato.esVegetariano && (
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-bolivia-green/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <Leaf className="w-3.5 h-3.5" /> Veggie
              </span>
            )}
            {plato.picante && (
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-bolivia-red/20 text-red-400 border border-red-500/30 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5" /> Picante
              </span>
            )}
          </div>
        </div>

        {}
        <div className="space-y-8">
          <div className="space-y-3">
            <h1 className="font-andean text-3xl sm:text-4xl text-white font-bold leading-tight">
              {plato.nombre}
            </h1>
            <div className="font-andean text-3xl font-bold text-gold-400">
              Bs. {plato.precio.toFixed(2)}
            </div>
          </div>

          <p className="text-sm text-amber-100/70 font-light leading-relaxed border-t border-b border-gold-500/10 py-6">
            {plato.descripcion}
          </p>

          {}
          {plato.ingredientes && plato.ingredientes.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-andean text-xs uppercase tracking-widest text-gold-500 font-bold">Ingredientes Típicos</h3>
              <div className="flex flex-wrap gap-2">
                {plato.ingredientes.map(ing => (
                  <span
                    key={ing.id}
                    className="text-xs px-3 py-1.5 rounded-lg bg-dark-800 text-amber-100/70 border border-gold-500/10"
                  >
                    {ing.nombre}
                  </span>
                ))}
              </div>
            </div>
          )}

          {}
          <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
            {}
            <div className="flex items-center gap-3 bg-dark-800 border border-gold-500/20 rounded-2xl px-4 py-3">
              <button
                onClick={() => setCantidad(prev => Math.max(1, prev - 1))}
                className="text-amber-200/60 hover:text-white p-1"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-base font-semibold text-white w-6 text-center">{cantidad}</span>
              <button
                onClick={() => setCantidad(prev => prev + 1)}
                className="text-amber-200/60 hover:text-white p-1"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {}
            <button
              onClick={handleAddToCart}
              disabled={!plato.disponible}
              className={`flex-1 w-full py-4 rounded-2xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-xl ${
                plato.disponible
                  ? 'bg-gold-500 hover:bg-gold-400 text-dark-900 shadow-gold-500/10'
                  : 'bg-dark-700 text-amber-200/30 cursor-not-allowed'
              }`}
            >
              <Plus className="w-4 h-4" />
              <span>Añadir al Pedido — Bs. {(plato.precio * cantidad).toFixed(2)}</span>
            </button>
          </div>
        </div>
      </div>

      {}
      <div className="space-y-8 pt-8 border-t border-gold-500/10">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold-500 font-semibold">
            <Wine className="w-4 h-4" />
            <span>Maridaje con Vinos Bolivianos</span>
          </div>
          <h2 className="font-andean text-2xl sm:text-3xl text-white font-bold">Bebidas & Vinos Recomendados</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {}
          {plato.maridajesSommelier && plato.maridajesSommelier.length > 0 && (
            <div className="p-6 rounded-2xl bg-dark-800/60 border border-gold-500/20 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold flex items-center gap-1.5">
                  <Award className="w-4 h-4" /> Recomendación de la Casa
                </span>
              </div>
              {plato.maridajesSommelier.map(m => (
                <div key={m.vinoId} className="flex gap-4 items-center bg-dark-900/60 p-3 rounded-xl border border-gold-500/10">
                  <img
                    src={getVinoImageUrl(m.tipo, m.imagenUrl)}
                    alt={m.nombre}
                    className="w-14 h-14 rounded-lg object-cover bg-dark-800"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif text-sm font-semibold text-white truncate">{m.nombre}</h4>
                    <p className="text-xs text-amber-200/50">{m.tipo} · {m.bodega}</p>
                    <span className="text-xs font-andean text-gold-400 font-bold">Bs. {m.precio.toFixed(2)}</span>
                  </div>
                  <Link
                    to={`/vinos/${m.vinoId}`}
                    className="text-xs text-gold-400 hover:underline px-3 py-1.5 rounded-lg bg-gold-500/10 border border-gold-500/30"
                  >
                    Ver Bebida
                  </Link>
                </div>
              ))}
            </div>
          )}

          {}
          {plato.maridajesSemanticos && plato.maridajesSemanticos.length > 0 && (
            <div className="p-6 rounded-2xl bg-dark-800/60 border border-gold-500/10 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Maridaje Algorítmico IA (Similitud Vectorial)
                </span>
              </div>
              {plato.maridajesSemanticos.map(s => (
                <div key={s.id} className="flex gap-4 items-center bg-dark-900/60 p-3 rounded-xl border border-gold-500/10">
                  <img
                    src={getVinoImageUrl(s.tipo, s.imagenUrl)}
                    alt={s.nombre}
                    className="w-14 h-14 rounded-lg object-cover bg-dark-800"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif text-sm font-semibold text-white truncate">{s.nombre}</h4>
                    <p className="text-xs text-amber-200/50">{s.tipo} · {s.bodega}</p>
                    <span className="text-[10px] text-emerald-400 font-mono">
                      Match: {((1 - s.score) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <Link
                    to={`/vinos/${s.id}`}
                    className="text-xs text-amber-200 hover:text-white px-3 py-1.5 rounded-lg bg-dark-800 border border-gold-500/20"
                  >
                    Ver Bebida
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
