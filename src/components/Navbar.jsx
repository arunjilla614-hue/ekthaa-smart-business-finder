import { motion } from 'framer-motion';
import { ShoppingCart, MapPin, ChevronDown, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const { cartCount, setIsCartOpen, selectedLocation, setIsLocationOpen } = useCart();

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-30 glow-line"
      style={{
        background: 'rgba(6, 9, 24, 0.75)',
        backdropFilter: 'blur(24px) saturate(1.3)',
        WebkitBackdropFilter: 'blur(24px) saturate(1.3)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 via-purple-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20 group-hover:shadow-primary-500/40 transition-all group-hover:scale-105">
                <Sparkles size={17} className="text-white" />
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-surface-950 animate-pulse" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight">
                <span className="text-white">Ekthaa</span>
                <span className="gradient-text-static ml-1">Finder</span>
              </h1>
              <p className="text-[10px] text-surface-600 -mt-0.5 font-semibold tracking-widest uppercase">Smart Business</p>
            </div>
          </Link>

          {/* Right side */}
          <div className="flex items-center gap-2.5">
            {/* Location selector */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => setIsLocationOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-primary-500/20 transition-all cursor-pointer group"
            >
              <MapPin size={13} className="text-primary-400 group-hover:text-primary-300 transition-colors" />
              <span className="text-xs text-surface-300 font-medium hidden sm:inline">{selectedLocation.name}</span>
              <span className="text-sm sm:hidden">{selectedLocation.emoji}</span>
              <ChevronDown size={12} className="text-surface-600 group-hover:text-surface-400 transition-colors" />
            </motion.button>

            {/* Cart button */}
            <motion.button
              whileTap={{ scale: 0.93 }}
              id="cart-button"
              onClick={() => setIsCartOpen(true)}
              className="relative w-10 h-10 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] flex items-center justify-center transition-all hover:border-primary-500/20 cursor-pointer"
            >
              <ShoppingCart size={17} className="text-surface-300" />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] rounded-full bg-gradient-to-r from-accent-500 to-primary-500 text-white text-[10px] font-bold flex items-center justify-center px-1 badge-bounce shadow-lg shadow-accent-500/30"
                >
                  {cartCount}
                </motion.span>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
