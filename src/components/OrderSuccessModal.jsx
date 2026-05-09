import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Package, MapPin, Clock, Copy, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function OrderSuccessModal() {
  const { orderPlaced, setOrderPlaced } = useCart();

  if (!orderPlaced) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] modal-backdrop flex items-center justify-center p-4"
        onClick={() => setOrderPlaced(null)}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 40 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          onClick={e => e.stopPropagation()}
          className="w-full max-w-md rounded-3xl p-6 text-center relative overflow-hidden"
          style={{
            background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.98) 0%, rgba(10, 8, 30, 0.99) 100%)',
            border: '1px solid rgba(52, 211, 153, 0.2)',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(52, 211, 153, 0.08)',
          }}
        >
          {/* Confetti particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="confetti absolute"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${-10 + Math.random() * 20}%`,
                  width: `${4 + Math.random() * 6}px`,
                  height: `${4 + Math.random() * 6}px`,
                  borderRadius: Math.random() > 0.5 ? '50%' : '2px',
                  background: ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#8b5cf6'][Math.floor(Math.random() * 5)],
                  animationDelay: `${Math.random() * 0.8}s`,
                  animationDuration: `${1 + Math.random() * 1}s`,
                }}
              />
            ))}
          </div>

          {/* Close button */}
          <button
            onClick={() => setOrderPlaced(null)}
            className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={16} className="text-surface-400" />
          </button>

          {/* Success icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', damping: 12 }}
            className="relative mx-auto mb-4"
          >
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto breathe-glow" style={{ boxShadow: '0 0 30px rgba(52, 211, 153, 0.2)' }}>
              <CheckCircle2 size={40} className="text-emerald-400" />
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl font-extrabold text-white mb-1"
          >
            Order Placed! 🎉
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-sm text-surface-400 mb-5"
          >
            Your order has been confirmed and is being prepared.
          </motion.p>

          {/* Order details card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="rounded-2xl p-4 bg-white/3 border border-white/5 text-left mb-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Package size={14} className="text-primary-400" />
                <span className="text-xs text-surface-400">Order ID</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-primary-300 font-mono">{orderPlaced.id}</span>
                <button
                  onClick={() => navigator.clipboard?.writeText(orderPlaced.id)}
                  className="text-surface-500 hover:text-primary-400 transition-colors cursor-pointer"
                >
                  <Copy size={12} />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-emerald-400" />
                <span className="text-xs text-surface-400">Location</span>
              </div>
              <span className="text-xs font-medium text-surface-300">{orderPlaced.location}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-amber-400" />
                <span className="text-xs text-surface-400">Est. Delivery</span>
              </div>
              <span className="text-xs font-medium text-surface-300">30-45 min</span>
            </div>

            <div className="divider-gradient" />

            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white">Total Paid</span>
              <span className="text-lg font-extrabold gradient-text-static">₹{orderPlaced.grandTotal}</span>
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setOrderPlaced(null)}
            className="w-full py-3 rounded-xl btn-primary text-sm"
          >
            Continue Shopping
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
