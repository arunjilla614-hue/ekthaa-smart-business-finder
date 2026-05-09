import { motion } from 'framer-motion';
import { Search, Sparkles, TrendingUp, Store, Zap, Shield } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function HeroSection({ searchQuery, setSearchQuery }) {
  const { selectedLocation } = useCart();

  return (
    <section className="relative overflow-hidden">
      {/* Mesh gradient background */}
      <div className="absolute inset-0 mesh-gradient" />

      {/* Animated orbs */}
      <div className="absolute top-10 left-[10%] w-80 h-80 bg-primary-500/[0.07] rounded-full blur-[100px] float" />
      <div className="absolute bottom-0 right-[5%] w-96 h-96 bg-accent-500/[0.05] rounded-full blur-[120px] float" style={{ animationDelay: '3s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/[0.03] rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-18 sm:pt-20 sm:pb-24">
        <div className="text-center max-w-3xl mx-auto">
          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] mb-5 tracking-tight"
          >
            <span className="text-white">Discover Local</span>
            <br />
            <span className="gradient-text">Businesses Near You</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-surface-400 text-sm sm:text-base md:text-lg max-w-xl mx-auto mb-9 leading-relaxed"
          >
            Explore shops in <span className="text-primary-300 font-medium">{selectedLocation.name}</span>, browse catalogues, compare prices, and find the best deals — all in one place.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="relative max-w-2xl mx-auto"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-500/20 via-accent-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-700" />
              <div className="relative flex items-center">
                <Search size={18} className="absolute left-4 text-surface-500 z-10" />
                <input
                  id="hero-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search businesses, categories, or products..."
                  className="w-full pl-12 pr-32 py-4 sm:py-4.5 rounded-2xl text-white text-sm focus:outline-none transition-all input-premium"
                  style={{
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                  }}
                />
                <button className="absolute right-2 px-5 py-2.5 rounded-xl btn-primary text-sm cursor-pointer">
                  Search
                </button>
              </div>
            </div>

            {/* Search suggestions */}
            {searchQuery && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full left-0 right-0 mt-2 text-left"
              >
                <p className="text-xs text-surface-600 px-2">
                  Searching for "<span className="text-primary-400">{searchQuery}</span>" in {selectedLocation.name}...
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-5 sm:gap-8 mt-10"
          >
            {[
              { icon: Store, color: 'text-primary-400', label: '200+', desc: 'Businesses', bg: 'bg-primary-500/[0.06]' },
              { icon: TrendingUp, color: 'text-emerald-400', label: '50K+', desc: 'Users', bg: 'bg-emerald-500/[0.06]' },
              { icon: Sparkles, color: 'text-amber-400', label: '4.8', desc: 'Avg Rating', bg: 'bg-amber-500/[0.06]' },
              { icon: Shield, color: 'text-violet-400', label: '100%', desc: 'Verified', bg: 'bg-violet-500/[0.06]' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -2, scale: 1.05 }}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl ${stat.bg} border border-white/[0.04] cursor-default`}
              >
                <stat.icon size={15} className={stat.color} />
                <div className="text-left">
                  <span className="text-xs sm:text-sm font-bold text-white block leading-none">{stat.label}</span>
                  <span className="text-[10px] text-surface-600 hidden sm:inline">{stat.desc}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
