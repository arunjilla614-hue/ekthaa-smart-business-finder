import { motion } from 'framer-motion';
import { ShoppingCart, Tag, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function ProductCard({ product, businessName, index }) {
  const { addToCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    if (!product.inStock) return;
    addToCart(product, businessName);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-2xl overflow-hidden glass-card hover-card"
    >
      {/* Image */}
      <div className="relative h-40 overflow-hidden image-shine">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-950/70 via-transparent to-transparent" />

        {/* Offer badge */}
        {product.offer && (
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.05 + 0.2 }}
            className="absolute top-2.5 left-2.5 flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #ec4899, #ef4444)',
              color: 'white',
            }}
          >
            <Tag size={9} />
            {product.offer}
          </motion.div>
        )}

        {/* Out of stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-surface-950/75 backdrop-blur-sm flex items-center justify-center">
            <span className="px-3 py-1.5 rounded-lg bg-red-500/15 border border-red-500/20 text-red-300 text-[11px] font-bold">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3.5">
        <h4 className="text-[13px] font-semibold text-white mb-2 line-clamp-1 group-hover:text-primary-300 transition-colors duration-300">
          {product.name}
        </h4>

        <div className="flex items-end justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-extrabold text-white">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-[11px] text-surface-600 line-through">₹{product.originalPrice}</span>
            )}
          </div>

          <motion.button
            whileTap={{ scale: 0.8 }}
            onClick={handleAdd}
            disabled={!product.inStock}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 cursor-pointer ${
              justAdded
                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                : product.inStock
                  ? 'bg-primary-500/10 text-primary-400 border border-primary-500/15 hover:bg-primary-500 hover:text-white hover:border-transparent hover:shadow-lg hover:shadow-primary-500/25'
                  : 'bg-white/[0.02] text-surface-700 cursor-not-allowed border border-white/[0.03]'
            }`}
          >
            {justAdded ? <Check size={16} /> : <ShoppingCart size={15} />}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
