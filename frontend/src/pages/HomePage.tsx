import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Utensils, Wine, Star, Compass, MapPin } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { getCategorias, getPlatosDestacados, getVinosDestacados } from '@/services/api';
import { DishCard } from '@/components/DishCard';
import { WineCard } from '@/components/WineCard';
import { SkeletonGrid } from '@/components/SkeletonCard';
import { motion } from 'framer-motion';

const HERO_BG = 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=2000&q=90';

const REGION_CARDS = [
  { name: 'Altiplano',  icon: '🏔️', desc: 'La Paz · Oruro · Potosí', color: 'from-blue-950/60' },
  { name: 'Valles',     icon: '🌄', desc: 'Cochabamba · Chuquisaca', color: 'from-green-950/60' },
  { name: 'Llanos',     icon: '🌿', desc: 'Santa Cruz · Beni · Pando', color: 'from-emerald-950/60' },
  { name: 'Tarija',     icon: '🍷', desc: 'Vinos & Singani boliviano', color: 'from-purple-950/60' },
];

export const HomePage: React.FC = () => {
  const { data: categorias = [] } = useQuery({
    queryKey: ['categorias'],
    queryFn: getCategorias,
  });

  const { data: platosDestacados = [], isLoading: loadingPlatos } = useQuery({
    queryKey: ['platos-destacados'],
    queryFn: () => getPlatosDestacados(6),
  });

  const { data: vinosDestacados = [], isLoading: loadingVinos } = useQuery({
    queryKey: ['vinos-destacados'],
    queryFn: () => getVinosDestacados(4),
  });

  return (
    <div className="space-y-24 pb-16">

      {}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {}
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_BG}
            alt="Cocina boliviana auténtica"
            className="w-full h-full object-cover scale-105 brightness-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-900/95 via-transparent to-dark-900/80" />
          {}
          <div className="absolute bottom-0 left-0 right-0 h-1.5 andean-divider" />
        </div>

        {}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          className="absolute right-[8%] top-[30%] w-32 h-32 opacity-10 hidden xl:block"
        >
          <div className="grid grid-cols-7 grid-rows-7 w-full h-full gap-0.5">
            {[...Array(49)].map((_, i) => {
              const colors = ['#D52B1E','#E8650A','#F9C900','#007A33','#003DA5','#6A0DAD','#F9C900'];
              return <div key={i} className="rounded-sm" style={{ background: colors[i % 7] }} />;
            })}
          </div>
        </motion.div>

        {}
        <div className="relative z-10 max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs uppercase tracking-[0.25em]"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>La Paz, Bolivia · Desde 1995</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-andean text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-bold tracking-tight leading-[1.1]"
          >
            El Alma de Bolivia
            <br />
            <span className="gold-gradient-text italic font-normal text-5xl sm:text-6xl lg:text-7xl">
              en Cada Plato
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm sm:text-base text-amber-100/70 font-light max-w-2xl mx-auto leading-relaxed"
          >
            Auténtica cocina boliviana — desde el fricase paceño y el silpancho cochabambino
            hasta los dulces de api con pastel. Tradición andina potenciada con búsqueda semántica de IA.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link
              to="/menu"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gold-500 hover:bg-gold-400 text-dark-900 font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-gold-500/20 flex items-center justify-center gap-3 group"
            >
              <Utensils className="w-4 h-4" />
              <span>Ver la Carta</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/descubrir"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-dark-800/80 hover:bg-dark-700 text-white font-medium text-xs uppercase tracking-widest border border-gold-500/20 hover:border-gold-500/60 transition-all flex items-center justify-center gap-3"
            >
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span>Buscar con IA</span>
            </Link>
          </motion.div>

          {}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex items-center justify-center gap-8 sm:gap-16 pt-6"
          >
            {[
              { value: '30+', label: 'Años de Tradición' },
              { value: '25',  label: 'Platos Bolivianos' },
              { value: '9',   label: 'Regiones de Bolivia' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="font-andean text-2xl font-bold text-gold-400">{stat.value}</div>
                <div className="text-[11px] text-amber-200/50 uppercase tracking-widest mt-0.5">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-3">
          <div className="andean-divider w-24 mx-auto" />
          <span className="text-xs uppercase tracking-[0.25em] text-gold-500">Recorrido gastronómico</span>
          <h2 className="font-andean text-3xl sm:text-4xl text-white font-bold">Sabores de Todo Bolivia</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {REGION_CARDS.map(region => (
            <Link
              key={region.name}
              to="/menu"
              className={`group relative rounded-2xl overflow-hidden bg-gradient-to-b ${region.color} to-dark-800/80 border border-gold-500/10 hover:border-gold-500/40 p-6 text-center transition-all duration-300 card-andean`}
            >
              <div className="text-4xl mb-3 animate-float">{region.icon}</div>
              <h3 className="font-andean font-bold text-white text-base group-hover:text-gold-400 transition-colors">
                {region.name}
              </h3>
              <p className="text-[11px] text-amber-200/50 mt-1">{region.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-3">
          <div className="andean-divider w-24 mx-auto" />
          <span className="text-xs uppercase tracking-[0.25em] text-gold-500">Nuestra Carta</span>
          <h2 className="font-andean text-3xl sm:text-4xl text-white font-bold">Categorías del Menú</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categorias.map(cat => (
            <Link
              key={cat.id}
              to={`/menu?categoriaId=${cat.id}`}
              className="group p-6 rounded-2xl bg-dark-800/60 border border-gold-500/10 hover:border-gold-500/50 transition-all duration-300 text-center flex flex-col items-center justify-between card-andean"
            >
              <div className="w-12 h-12 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 group-hover:bg-gold-500 group-hover:text-dark-900 transition-colors mb-4">
                <Utensils className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-base font-semibold text-white group-hover:text-gold-400 transition-colors">
                  {cat.nombre}
                </h3>
                <span className="text-[11px] text-amber-200/40 block mt-1">{cat.totalPlatos} platos</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-gold-500">Recomendaciones del día</span>
            <h2 className="font-andean text-3xl sm:text-4xl text-white font-bold mt-1">Platos Bolivianos</h2>
            <div className="andean-divider w-20 mt-3" />
          </div>
          <Link
            to="/menu"
            className="text-xs uppercase tracking-widest text-gold-400 hover:text-gold-300 font-semibold flex items-center gap-2"
          >
            <span>Ver carta completa</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loadingPlatos ? (
          <SkeletonGrid count={6} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {platosDestacados.map(plato => (
              <DishCard key={plato.id} plato={plato} />
            ))}
          </div>
        )}
      </section>

      {}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden border border-gold-500/20 p-8 sm:p-12 md:p-16 bg-dark-800/60">
          {}
          <div className="absolute inset-0 opacity-5">
            <div className="grid grid-cols-7 h-full">
              {['#D52B1E','#E8650A','#F9C900','#007A33','#003DA5','#6A0DAD','#F9C900'].map((c, i) => (
                <div key={i} style={{ background: c }} />
              ))}
            </div>
          </div>
          <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />

          <div className="max-w-2xl relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Búsqueda con IA · SQL Server 2025 VECTOR</span>
            </div>

            <h2 className="font-andean text-3xl sm:text-5xl text-white leading-tight font-bold">
              Encuentra tu Plato<br />
              <span className="gold-gradient-text">con Palabras Naturales</span>
            </h2>

            <p className="text-xs sm:text-sm text-amber-100/60 font-light leading-relaxed">
              Escribe exactamente lo que te apetece:{' '}
              <span className="italic text-gold-400">"una sopa contundente para el frío"</span>,{' '}
              <span className="italic text-gold-400">"plato típico de Cochabamba"</span> o{' '}
              <span className="italic text-gold-400">"algo dulce de Bolivia"</span>.
              Nuestra IA en SQL Server 2025 encuentra la combinación perfecta con búsqueda vectorial semántica.
            </p>

            <Link
              to="/descubrir"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gold-500 text-dark-900 font-bold text-xs uppercase tracking-widest hover:bg-gold-400 transition-colors shadow-xl shadow-gold-500/20"
            >
              <Compass className="w-4 h-4" />
              <span>Probar Búsqueda IA</span>
            </Link>
          </div>
        </div>
      </section>

      {}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-gold-500">Tarijeños & Singani</span>
            <h2 className="font-andean text-3xl sm:text-4xl text-white font-bold mt-1">Vinos de Bolivia</h2>
            <div className="andean-divider w-20 mt-3" />
          </div>
          <Link
            to="/vinos"
            className="text-xs uppercase tracking-widest text-gold-400 hover:text-gold-300 font-semibold flex items-center gap-2"
          >
            <span>Ver todas las bebidas</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loadingVinos ? (
          <SkeletonGrid count={4} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {vinosDestacados.map(vino => (
              <WineCard key={vino.id} vino={vino} />
            ))}
          </div>
        )}
      </section>

      {}
      <section className="max-w-3xl mx-auto px-4 text-center space-y-4 py-8">
        <div className="andean-divider w-32 mx-auto" />
        <blockquote className="font-serif text-xl sm:text-2xl italic text-amber-100/70 leading-relaxed">
          "La cocina boliviana es el abrazo de los Andes, el calor del altiplano y la alegría de los valles, todo junto en un plato."
        </blockquote>
        <p className="text-xs text-gold-500 uppercase tracking-widest">— Tradición andina</p>
        <div className="andean-divider w-32 mx-auto" />
      </section>
    </div>
  );
};
