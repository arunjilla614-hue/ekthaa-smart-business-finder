import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Search, Navigation, Check, Globe } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function LocationSelector() {
  const { isLocationOpen, setIsLocationOpen, selectedLocation, setSelectedLocation, locations } = useCart();
  const [search, setSearch] = useState('');

  const filtered = locations.filter(loc =>
    loc.name.toLowerCase().includes(search.toLowerCase()) ||
    loc.state.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (location) => {
    setSelectedLocation(location);
    setIsLocationOpen(false);
    setSearch('');
  };

  if (!isLocationOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] modal-backdrop flex items-start justify-center pt-20 sm:pt-24 px-4"
        onClick={() => setIsLocationOpen(false)}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: -20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: -20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={e => e.stopPropagation()}
          className="w-full max-w-md rounded-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.98) 0%, rgba(10, 8, 30, 0.99) 100%)',
            border: '1px solid rgba(99, 102, 241, 0.15)',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(99, 102, 241, 0.08)',
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <Globe size={18} className="text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Select Location</h2>
                <p className="text-xs text-surface-500">Choose your delivery city</p>
              </div>
            </div>
            <button
              onClick={() => setIsLocationOpen(false)}
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={16} className="text-surface-400" />
            </button>
          </div>

          {/* Current location */}
          <div className="px-5 pt-4">
            <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-primary-500/5 border border-primary-500/15 hover:bg-primary-500/10 transition-all cursor-pointer group">
              <div className="w-9 h-9 rounded-lg bg-primary-500/15 flex items-center justify-center group-hover:bg-primary-500/25 transition-colors">
                <Navigation size={16} className="text-primary-400" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-semibold text-primary-300">Use Current Location</p>
                <p className="text-xs text-surface-500">Enable GPS for accurate results</p>
              </div>
              <MapPin size={14} className="text-primary-400 animate-pulse" />
            </button>
          </div>

          {/* Search */}
          <div className="px-5 pt-3">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search cities..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl input-premium text-sm"
                autoFocus
              />
            </div>
          </div>

          {/* City list */}
          <div className="p-4 max-h-80 overflow-y-auto no-scrollbar">
            <p className="text-[10px] font-semibold text-surface-600 uppercase tracking-wider mb-2 px-1">Popular Cities</p>
            <div className="space-y-1">
              {filtered.map(location => {
                const isSelected = selectedLocation.id === location.id;
                return (
                  <motion.button
                    key={location.id}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelect(location)}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-primary-500/10 border border-primary-500/20'
                        : 'bg-transparent hover:bg-white/3 border border-transparent'
                    }`}
                  >
                    <span className="text-lg">{location.emoji}</span>
                    <div className="flex-1 text-left">
                      <p className={`text-sm font-semibold ${isSelected ? 'text-primary-300' : 'text-white'}`}>{location.name}</p>
                      <p className="text-xs text-surface-500">{location.state}</p>
                    </div>
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-5 h-5 rounded-full bg-primary-500 flex items-center justify-center"
                      >
                        <Check size={12} className="text-white" />
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-8">
                <p className="text-sm text-surface-500">No cities found for "{search}"</p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
