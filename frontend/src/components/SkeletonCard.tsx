import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="rounded-2xl bg-dark-800/60 border border-white/5 overflow-hidden flex flex-col h-full animate-pulse">
      <div className="aspect-[4/3] bg-dark-700/50 w-full" />
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="h-4 bg-dark-700/60 rounded w-3/4" />
          <div className="h-3 bg-dark-700/40 rounded w-full" />
          <div className="h-3 bg-dark-700/40 rounded w-2/3" />
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-white/5">
          <div className="h-3 bg-dark-700/50 rounded w-16" />
          <div className="h-8 bg-dark-700/60 rounded-xl w-20" />
        </div>
      </div>
    </div>
  );
};

export const SkeletonGrid: React.FC<{ count?: number }> = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
};
