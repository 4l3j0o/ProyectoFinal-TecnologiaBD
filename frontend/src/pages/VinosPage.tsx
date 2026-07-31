import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, RotateCcw, Sparkles } from 'lucide-react';
import { getVinos, getVinoTipos } from '@/services/api';
import { WineCard } from '@/components/WineCard';
import { SkeletonGrid } from '@/components/SkeletonCard';
import { EmptyState } from '@/components/EmptyState';
import { SemanticSearchModal } from '@/components/SemanticSearchModal';

export const VinosPage: React.FC = () => {
  const [tipo, setTipo] = useState<string | undefined>(undefined);
  const [busqueda, setBusqueda] = useState('');
  const [ordenarPor, setOrdenarPor] = useState('nombre');
  const [pagina, setPagina] = useState(1);

  const [modalAiOpen, setModalAiOpen] = useState(false);
  const [modalInitialQuery, setModalInitialQuery] = useState('');

  const { data: tipos = [] } = useQuery({
    queryKey: ['vino-tipos'],
    queryFn: getVinoTipos,
  });

  const { data, isLoading } = useQuery({
    queryKey: ['vinos', { tipo, busqueda, ordenarPor, pagina }],
    queryFn: () =>
      getVinos({
        tipo,
        busqueda: busqueda || undefined,
        ordenarPor,
        pagina,
        tamanioPagina: 12,
      }),
  });

  const handleResetFilters = () => {
    setTipo(undefined);
    setBusqueda('');
    setOrdenarPor('nombre');
    setPagina(1);
  };

  const abrirBusquedaAiConTexto = (textoEjemplo: string) => {
    setModalInitialQuery(textoEjemplo);
    setModalAiOpen(true);
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="andean-divider w-24 mx-auto" />
        <span className="text-xs uppercase tracking-[0.25em] text-gold-500 font-bold">Cava Boliviana</span>
        <h1 className="font-andean text-4xl sm:text-5xl text-white font-bold">Vinos & Singanis de Bolivia</h1>
        <p className="text-xs sm:text-sm text-amber-100/60 font-light">
          Selección de vinos tarijeños y de los valles del Cinti, producidos a más de 1.800 metros de altitud. Precios en Bolivianos (Bs.).
        </p>
      </div>

      {}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {}
          <div className="flex-1 w-full flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-amber-200/40 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={busqueda}
                onChange={e => {
                  setBusqueda(e.target.value);
                  setPagina(1);
                }}
                placeholder="Buscar Kohlberg, Campos de Solana, Singani..."
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-dark-800/90 border border-gold-500/20 text-white placeholder-amber-200/30 text-xs focus:outline-none focus:border-gold-500 transition-colors"
              />
            </div>

            <button
              onClick={() => abrirBusquedaAiConTexto(busqueda || 'vino tarijeño para acompañar carne')}
              className="px-4 py-3 rounded-xl bg-gold-500/10 hover:bg-gold-500 text-gold-400 hover:text-dark-900 border border-gold-500/30 font-semibold text-xs transition-all flex items-center gap-2 shrink-0"
              title="Buscar usando Embeddings IA"
            >
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">Búsqueda Semántica IA</span>
            </button>
          </div>

          {}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <span className="text-xs text-amber-200/50 font-light">Ordenar por:</span>
            <select
              value={ordenarPor}
              onChange={e => setOrdenarPor(e.target.value)}
              className="bg-dark-800 border border-gold-500/20 text-white text-xs px-4 py-3 rounded-xl focus:outline-none focus:border-gold-500"
            >
              <option value="nombre">Nombre (A-Z)</option>
              <option value="precio_asc">Precio (Bs. Menor a Mayor)</option>
              <option value="precio_desc">Precio (Bs. Mayor a Menor)</option>
              <option value="anio_desc">Año de Cosecha</option>
            </select>
          </div>
        </div>

        {}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <span className="text-gold-500 font-semibold flex items-center gap-1 shrink-0 text-[11px]">
            <Sparkles className="w-3.5 h-3.5" /> Pruebe Maridajes IA:
          </span>
          {[
            'vino de Tarija para carne de res',
            'blanco seco para trucha del Titicaca',
            'singani artesanal de altura',
            'espumoso dulce para postre'
          ].map(prompt => (
            <button
              key={prompt}
              onClick={() => abrirBusquedaAiConTexto(prompt)}
              className="px-3 py-1 rounded-full bg-dark-800/80 hover:bg-gold-500/20 text-amber-100/70 hover:text-gold-400 border border-gold-500/20 shrink-0 transition-colors text-[11px]"
            >
              "{prompt}"
            </button>
          ))}
        </div>

        {}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-gold-500/10">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                setTipo(undefined);
                setPagina(1);
              }}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                tipo === undefined
                  ? 'bg-gold-500 text-dark-900 font-bold'
                  : 'bg-dark-800 text-amber-100/70 hover:text-white border border-gold-500/20'
              }`}
            >
              Todas las Bebidas
            </button>
            {tipos.map(t => (
              <button
                key={t}
                onClick={() => {
                  setTipo(t);
                  setPagina(1);
                }}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  tipo === t
                    ? 'bg-gold-500 text-dark-900 font-bold'
                    : 'bg-dark-800 text-amber-100/70 hover:text-white border border-gold-500/20'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {(tipo || busqueda || ordenarPor !== 'nombre') && (
            <button
              onClick={handleResetFilters}
              className="p-2 text-amber-200/50 hover:text-gold-400 transition-colors"
              title="Limpiar filtros"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {}
      {isLoading ? (
        <SkeletonGrid count={8} />
      ) : !data || data.data.length === 0 ? (
        <EmptyState onAction={handleResetFilters} actionText="Restablecer Filtros" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.data.map(vino => (
            <WineCard key={vino.id} vino={vino} />
          ))}
        </div>
      )}

      {}
      {data && data.pagination.totalPaginas > 1 && (
        <div className="flex items-center justify-center gap-2 pt-8">
          {Array.from({ length: data.pagination.totalPaginas }).map((_, i) => {
            const pageNum = i + 1;
            return (
              <button
                key={pageNum}
                onClick={() => setPagina(pageNum)}
                className={`w-10 h-10 rounded-xl font-semibold text-xs transition-all ${
                  pagina === pageNum
                    ? 'bg-gold-500 text-dark-900 font-bold'
                    : 'bg-dark-800 text-amber-200/60 hover:text-white border border-gold-500/20'
                }`}
              >
                {pageNum}
              </button>
            );
          })}
        </div>
      )}

      {}
      <SemanticSearchModal
        isOpen={modalAiOpen}
        onClose={() => setModalAiOpen(false)}
        initialQuery={modalInitialQuery}
      />
    </div>
  );
};
