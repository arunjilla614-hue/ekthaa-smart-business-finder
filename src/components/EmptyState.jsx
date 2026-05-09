import { motion } from 'framer-motion';
import { SearchX, RefreshCw } from 'lucide-react';

export default function EmptyState({ searchQuery, onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-24 px-4 text-center"
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, type: 'spring' }}
        className="relative mb-6"
      >
        <div className="w-28 h-28 rounded-full bg-white/[0.02] border border-white/[0.04] flex items-center justify-center">
          <SearchX size={44} className="text-surface-700" />
        </div>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', damping: 10 }}
          className="absolute -top-1 -right-1 w-9 h-9 rounded-full bg-accent-500/8 border border-accent-500/15 flex items-center justify-center"
        >
          <span className="text-lg">😕</span>
        </motion.div>
      </motion.div>

      <h3 className="text-xl font-extrabold text-white mb-2">No businesses found</h3>
      <p className="text-sm text-surface-500 max-w-md mb-7 leading-relaxed">
        {searchQuery
          ? <>We couldn't find any businesses matching "<span className="text-primary-400 font-medium">{searchQuery}</span>". Try a different search term or category.</>
          : 'No businesses available in this category. Please try another one.'}
      </p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onReset}
        className="flex items-center gap-2 px-6 py-3 rounded-xl btn-primary text-sm"
      >
        <RefreshCw size={14} />
        Reset Filters
      </motion.button>
    </motion.div>
  );
}
