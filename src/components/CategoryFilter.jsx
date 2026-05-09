import { motion } from 'framer-motion';
import {
  LayoutGrid, UtensilsCrossed, ShoppingBasket, Shirt,
  Cpu, Scissors, Pill
} from 'lucide-react';
import { categories } from '../data/mockData';

const iconMap = {
  LayoutGrid, UtensilsCrossed, ShoppingBasket, Shirt,
  Cpu, Scissors, Pill
};

export default function CategoryFilter({ selectedCategory, setSelectedCategory }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {categories.map((cat, index) => {
          const Icon = iconMap[cat.icon];
          const isActive = selectedCategory === cat.id;

          return (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-semibold whitespace-nowrap transition-all duration-300 cursor-pointer ${
                isActive
                  ? `bg-gradient-to-r ${cat.color} text-white shadow-lg`
                  : 'bg-white/[0.02] text-surface-500 border border-white/[0.04] hover:bg-white/[0.05] hover:text-surface-300 hover:border-white/[0.08]'
              }`}
              style={isActive ? { boxShadow: '0 8px 25px rgba(99, 102, 241, 0.2)' } : {}}
            >
              {Icon && <Icon size={15} />}
              {cat.name}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
