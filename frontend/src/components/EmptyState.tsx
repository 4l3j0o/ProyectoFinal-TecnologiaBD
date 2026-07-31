import React from 'react';
import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No se encontraron resultados',
  description = 'Intente ajustar sus filtros o términos de búsqueda para encontrar lo que desea.',
  actionText,
  onAction,
}) => {
  return (
    <div className="py-16 text-center flex flex-col items-center justify-center rounded-2xl bg-dark-800/40 border border-white/5 p-8 max-w-lg mx-auto">
      <div className="w-16 h-16 rounded-full bg-dark-700/80 border border-white/10 flex items-center justify-center text-gold-500 mb-4">
        <SearchX className="w-8 h-8" />
      </div>
      <h3 className="font-serif text-xl text-white font-semibold mb-2">{title}</h3>
      <p className="text-xs text-gray-400 font-light leading-relaxed mb-6">{description}</p>
      {actionText && onAction && (
        <button
          onClick={onAction}
          className="text-xs uppercase tracking-widest px-5 py-2.5 rounded-full bg-gold-500 text-black font-semibold hover:bg-gold-400 transition-colors"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};
