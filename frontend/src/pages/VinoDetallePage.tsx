import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Plus, Wine as WineIcon, ArrowLeft, Calendar, Building2 } from 'lucide-react';
import { getVinoById, getVinoImageUrl } from '@/services/api';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

export const VinoDetallePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const vinoId = Number(id);
  const { addItem } = useCart();

  const { data: vino, isLoading, isError } = useQuery({
    queryKey: ['vino', vinoId],
    queryFn: () => getVinoById(vinoId),
    enabled: !!vinoId,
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
          </div>
        </div>
      </div>
    );
  }

  if (isError || !vino) {
    return (
      <div className="pt-36 pb-24 max-w-xl mx-auto px-4 text-center space-y-4">
        <h2 className="font-andean text-2xl text-white font-bold">Vino no encontrado</h2>
        <p className="text-xs text-amber-200/50">La bebida solicitada no existe en nuestra cava.</p>
        <Link
          to="/vinos"
          className="inline-block text-xs uppercase tracking-widest px-5 py-2.5 rounded-full bg-gold-500 text-dark-900 font-bold"
        >
          Volver a Vinos
        </Link>
      </div>
    );
  }

  const imgUrl = getVinoImageUrl(vino.tipo, vino.imagenUrl);

  const handleAddToCart = () => {
    addItem({
      type: 'vino',
      itemId: vino.id,
      nombre: vino.nombre,
      precio: vino.precio,
      imagenUrl: vino.imagenUrl,
      detallesExtra: `${vino.tipo} · ${vino.bodega}`,
    });
    toast.success(`🍷 Añadido al pedido`, {
      description: vino.nombre,
    });
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      <Link
        to="/vinos"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-amber-200/50 hover:text-gold-400 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Volver a Vinos</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {}
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-dark-800 border border-gold-500/20 shadow-2xl">
          <img src={imgUrl} alt={vino.nombre} className="w-full h-full object-cover" />
          <div className="absolute top-4 left-4 flex gap-2 z-10">
            <span className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-dark-900/90 backdrop-blur-md text-gold-400 border border-gold-500/30 flex items-center gap-1">
              <WineIcon className="w-3.5 h-3.5 text-gold-500" />
              {vino.tipo}
            </span>
          </div>
        </div>

        {}
        <div className="space-y-8">
          <div className="space-y-3">
            <span className="text-xs font-semibold text-gold-500 uppercase tracking-widest block">
              {vino.bodega}
            </span>
            <h1 className="font-andean text-3xl sm:text-4xl text-white font-bold leading-tight">
              {vino.nombre}
            </h1>
            <div className="font-andean text-3xl font-bold text-gold-400">
              Bs. {vino.precio.toFixed(2)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-gold-500/10">
            <div className="flex items-center gap-3">
              <Building2 className="w-5 h-5 text-gold-500" />
              <div>
                <span className="text-[10px] text-amber-200/50 uppercase tracking-wider block">Bodega</span>
                <span className="text-xs font-semibold text-white">{vino.bodega}</span>
              </div>
            </div>

            {vino.anio && (
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gold-500" />
                <div>
                  <span className="text-[10px] text-amber-200/50 uppercase tracking-wider block">Cosecha</span>
                  <span className="text-xs font-semibold text-white">{vino.anio}</span>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <h3 className="font-andean text-xs uppercase tracking-widest text-gold-500 font-bold">Notas de Cata & Maridaje</h3>
            <p className="text-sm text-amber-100/70 font-light leading-relaxed">
              {vino.descripcion}
            </p>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!vino.disponible}
            className={`w-full py-4 rounded-2xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-xl ${
              vino.disponible
                ? 'bg-gold-500 hover:bg-gold-400 text-dark-900 shadow-gold-500/10'
                : 'bg-dark-700 text-amber-200/30 cursor-not-allowed'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>Añadir al Pedido — Bs. {vino.precio.toFixed(2)}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
