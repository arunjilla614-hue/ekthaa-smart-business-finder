import { motion } from 'framer-motion';
import { ArrowUpDown, MapPin, Star, TrendingUp } from 'lucide-react';

const sortOptions = [
  { id: 'nearest', label: 'Nearest', icon: MapPin },
  { id: 'highest_rated', label: 'Highest Rated', icon: Star },
  { id: 'most_popular', label: 'Most Popular', icon: TrendingUp },
];

export default function SortBar({ sortBy, setSortBy, resultCount }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-white/[0.03] border border-white/[0.05] flex items-center justify-center">
            <ArrowUpDown size={12} className="text-surface-600" />
          </div>
          <span className="text-sm text-surface-500">
            Showing <span className="text-white font-bold">{resultCount}</span> business{resultCount !== 1 ? 'es' : ''}
          </span>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.02] border border-white/[0.04]">
          {sortOptions.map((option) => {
            const Icon = option.icon;
            const isActive = sortBy === option.id;

            return (
              <motion.button
                key={option.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSortBy(option.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-primary-500/15 text-primary-300 shadow-sm'
                    : 'text-surface-600 hover:text-surface-400 hover:bg-white/[0.03]'
                }`}
              >
                <Icon size={11} />
                {option.label}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
