import { motion } from 'framer-motion';
import { ShoppingCart, X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Gift, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const {
    cartItems, isCartOpen, setIsCartOpen, cartTotal, cartCount,
    cartSavings, updateQuantity, removeFromCart, clearCart,
    setIsCheckoutOpen
  } = useCart();

  const handleCheckout = () => {
    setIsCartOpen(false);
    setTimeout(() => setIsCheckoutOpen(true), 200);
  };

  return (
    <>
      {/* Overlay */}
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 modal-backdrop z-40"
          onClick={() => setIsCartOpen(false)}
        />
      )}

      {/* Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: isCartOpen ? 0 : '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 280 }}
        className="fixed top-0 right-0 h-full w-full max-w-md z-50 flex flex-col"
        style={{
          background: 'linear-gradient(180deg, rgba(6, 9, 24, 0.98) 0%, rgba(10, 8, 30, 0.99) 100%)',
          borderLeft: '1px solid rgba(99, 102, 241, 0.1)',
          boxShadow: '-20px 0 60px rgba(0, 0, 0, 0.4)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 via-purple-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
              <ShoppingCart size={18} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Your Cart</h2>
              <p className="text-xs text-surface-500">{cartCount} item{cartCount !== 1 ? 's' : ''} added</p>
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="w-9 h-9 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] flex items-center justify-center transition-colors cursor-pointer border border-white/5"
          >
            <X size={16} className="text-surface-400" />
          </button>
        </div>

        {/* Free delivery banner */}
        {cartCount > 0 && cartTotal < 500 && (
          <div className="mx-5 mt-4 p-3 rounded-xl bg-amber-500/5 border border-amber-500/10">
            <div className="flex items-center gap-2 mb-1.5">
              <Gift size={14} className="text-amber-400" />
              <span className="text-xs font-semibold text-amber-300">Add ₹{500 - cartTotal} more for FREE delivery</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((cartTotal / 500) * 100, 100)}%` }}
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500 progress-bar"
              />
            </div>
          </div>
        )}

        {cartCount > 0 && cartTotal >= 500 && (
          <div className="mx-5 mt-4 p-2.5 rounded-xl bg-emerald-500/5 border border-emerald-500/10 flex items-center gap-2">
            <Sparkles size={14} className="text-emerald-400" />
            <span className="text-xs font-semibold text-emerald-300">You've unlocked FREE delivery! 🎉</span>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3 no-scrollbar">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-24 h-24 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center mb-5"
              >
                <ShoppingBag size={36} className="text-surface-700" />
              </motion.div>
              <h3 className="text-lg font-bold text-surface-300 mb-1">Your cart is empty</h3>
              <p className="text-sm text-surface-600 max-w-[240px]">Browse businesses and add your favourite items to get started</p>
            </div>
          ) : (
            cartItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ delay: index * 0.03 }}
                className="flex gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-primary-500/15 transition-all group"
              >
                <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {item.offer && (
                    <div className="absolute top-0 left-0 px-1 py-0.5 bg-accent-500 text-[8px] font-bold text-white rounded-br-md">
                      {item.offer}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-white truncate">{item.name}</h4>
                  <p className="text-[11px] text-surface-600 truncate">{item.businessName}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-sm font-bold text-primary-400">₹{item.price * item.quantity}</span>
                      {item.originalPrice && (
                        <span className="text-[10px] text-surface-600 line-through">₹{item.originalPrice * item.quantity}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-6 h-6 rounded-md bg-white/5 hover:bg-red-500/15 flex items-center justify-center transition-colors cursor-pointer border border-white/5"
                      >
                        <Minus size={11} className="text-surface-400" />
                      </button>
                      <span className="text-xs font-bold text-white min-w-[18px] text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-6 h-6 rounded-md bg-white/5 hover:bg-primary-500/15 flex items-center justify-center transition-colors cursor-pointer border border-white/5"
                      >
                        <Plus size={11} className="text-surface-400" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="w-6 h-6 rounded-md bg-white/5 hover:bg-red-500/20 flex items-center justify-center transition-colors ml-0.5 cursor-pointer border border-white/5"
                      >
                        <Trash2 size={11} className="text-red-400/60 hover:text-red-400" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-white/5 space-y-3">
            {/* Savings badge */}
            {cartSavings > 0 && (
              <div className="flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                <Gift size={13} className="text-emerald-400" />
                <span className="text-xs font-semibold text-emerald-300">You're saving ₹{cartSavings} on this order!</span>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-surface-500">Subtotal</span>
                <span className="text-sm font-medium text-surface-300">₹{cartTotal}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-surface-500">Delivery</span>
                <span className={`text-sm font-medium ${cartTotal >= 500 ? 'text-emerald-400' : 'text-surface-300'}`}>
                  {cartTotal >= 500 ? 'FREE' : '₹40'}
                </span>
              </div>
              <div className="divider-gradient" />
              <div className="flex items-center justify-between">
                <span className="text-base font-bold text-white">Total</span>
                <span className="text-xl font-extrabold gradient-text-static">₹{cartTotal + (cartTotal >= 500 ? 0 : 40)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl btn-primary text-sm group"
            >
              Proceed to Checkout
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={clearCart}
              className="w-full py-2.5 rounded-xl bg-white/[0.02] text-surface-600 text-xs font-medium hover:bg-red-500/5 hover:text-red-400 transition-colors cursor-pointer border border-white/[0.03]"
            >
              Clear Cart
            </button>
          </div>
        )}
      </motion.div>
    </>
  );
}
