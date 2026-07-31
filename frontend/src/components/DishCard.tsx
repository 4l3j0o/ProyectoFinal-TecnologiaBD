import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Flame, Leaf } from 'lucide-react';
import { PlatoList } from '@/types';
import { useCart } from '@/contexts/CartContext';
import { getPlatoImageUrl } from '@/services/api';
import { toast } from 'sonner';

interface DishCardProps {
  plato: PlatoList;
}

export const DishCard: React.FC<DishCardProps> = ({ plato }) => {
  const { addItem } = useCart();
  const imgUrl = getPlatoImageUrl(plato.nombre, plato.imagenUrl);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      type: 'plato',
      itemId: plato.id,
      nombre: plato.nombre,
      precio: plato.precio,
      imagenUrl: plato.imagenUrl,
    });
    toast.success(`🍲 ${plato.nombre}`, {
      description: 'Añadido a tu pedido.',
    });
  };

  return (
    <div className="card-andean group relative rounded-2xl bg-dark-800/80 border border-gold-500/10 hover:border-gold-500/40 transition-all duration-300 overflow-hidden flex flex-col h-full">
      {}
      <div className="relative aspect-[4/3] overflow-hidden bg-dark-900">
        <img
          src={imgUrl}
          alt={plato.nombre}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-80 group-hover:brightness-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/20 to-transparent opacity-90" />

        {}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <span className="text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full bg-dark-900/85 backdrop-blur-md text-gold-400 border border-gold-500/30">
            {plato.categoria}
          </span>
          {plato.esVegetariano && (
            <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-bolivia-green/20 backdrop-blur-md text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
              <Leaf className="w-3 h-3" /> Veggie
            </span>
          )}
          {plato.picante && (
            <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-bolivia-red/20 backdrop-blur-md text-red-400 border border-red-500/30 flex items-center gap-1">
              <Flame className="w-3 h-3" /> Picante
            </span>
          )}
        </div>

        {}
        <div className="absolute bottom-3 right-3 z-10">
          <span className="font-andean text-base font-bold text-white bg-dark-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-gold-500/20">
            Bs. {plato.precio.toFixed(2)}
          </span>
        </div>
      </div>

      {}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <Link to={`/platos/${plato.id}`} className="group-hover:text-gold-400 transition-colors">
            <h3 className="font-serif text-base font-semibold text-white leading-snug mb-2">
              {plato.nombre}
            </h3>
          </Link>
          <p className="text-xs text-amber-100/50 line-clamp-2 leading-relaxed font-light">
            {plato.descripcion}
          </p>
        </div>

        {}
        <div className="pt-2 flex items-center justify-between border-t border-gold-500/10">
          <Link
            to={`/platos/${plato.id}`}
            className="text-xs uppercase tracking-wider text-amber-200/50 hover:text-gold-400 transition-colors"
          >
            Ver detalle
          </Link>

          <button
            onClick={handleAddToCart}
            disabled={!plato.disponible}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              plato.disponible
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
