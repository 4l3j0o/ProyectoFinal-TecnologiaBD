import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Wine as WineIcon } from 'lucide-react';
import { VinoList } from '@/types';
import { useCart } from '@/contexts/CartContext';
import { getVinoImageUrl } from '@/services/api';
import { toast } from 'sonner';

interface WineCardProps {
  vino: VinoList;
}

export const WineCard: React.FC<WineCardProps> = ({ vino }) => {
  const { addItem } = useCart();
  const imgUrl = getVinoImageUrl(vino.tipo, vino.imagenUrl);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      type: 'vino',
      itemId: vino.id,
      nombre: vino.nombre,
      precio: vino.precio,
      imagenUrl: vino.imagenUrl,
      detallesExtra: `${vino.tipo} · ${vino.bodega}`,
    });
    toast.success(`🍷 ${vino.nombre}`, {
      description: 'Añadido a tu pedido.',
    });
  };

  return (
    <div className="card-andean group relative rounded-2xl bg-dark-800/80 border border-gold-500/10 hover:border-gold-500/40 transition-all duration-300 overflow-hidden flex flex-col h-full">
      {}
      <div className="relative aspect-[4/3] overflow-hidden bg-dark-900">
        <img
          src={imgUrl}
          alt={vino.nombre}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-85 group-hover:brightness-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/20 to-transparent opacity-90" />

        {}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <span className="text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full bg-dark-900/85 backdrop-blur-md text-gold-400 border border-gold-500/30 flex items-center gap-1">
            <WineIcon className="w-3 h-3 text-gold-500" />
            {vino.tipo}
          </span>
          {vino.anio && (
            <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-dark-900/85 backdrop-blur-md text-amber-200/60 border border-gold-500/20">
              {vino.anio}
            </span>
          )}
        </div>

        {}
        <div className="absolute bottom-3 right-3 z-10">
          <span className="font-andean text-base font-bold text-white bg-dark-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-gold-500/20">
            Bs. {vino.precio.toFixed(2)}
          </span>
        </div>
      </div>

      {}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <span className="text-[11px] font-medium text-gold-500 uppercase tracking-widest block mb-1">
            {vino.bodega}
          </span>
          <Link to={`/vinos/${vino.id}`} className="group-hover:text-gold-400 transition-colors">
            <h3 className="font-serif text-base font-semibold text-white leading-snug mb-2">{vino.nombre}</h3>
          </Link>
          <p className="text-xs text-amber-100/50 line-clamp-2 leading-relaxed font-light">{vino.descripcion}</p>
        </div>

        {}
        <div className="pt-2 flex items-center justify-between border-t border-gold-500/10">
          <Link
            to={`/vinos/${vino.id}`}
            className="text-xs uppercase tracking-wider text-amber-200/50 hover:text-gold-400 transition-colors"
          >
            Ver Ficha
          </Link>

          <button
            onClick={handleAddToCart}
            disabled={!vino.disponible}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              vino.disponible
                ? 'bg-gold-500/10 hover:bg-gold-500 text-gold-400 hover:text-dark-900 border border-gold-500/30 hover:border-gold-500'
                : 'bg-dark-700 text-amber-200/30 cursor-not-allowed border border-transparent'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Pedir</span>
          </button>
        </div>
      </div>
    </div>
  );
};
