import { motion } from 'framer-motion';
import { Star, MapPin, Clock, Heart, ArrowRight, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function BusinessCard({ business, index }) {
  const { isFavourite, toggleFavourite } = useCart();
  const fav = isFavourite(business.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-2xl overflow-hidden glass-card hover-card"
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden image-shine">
        <img
          src={business.image}
          alt={business.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-950 via-surface-950/20 to-transparent" />

        {/* Top row: Status + Favourite */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold backdrop-blur-xl ${
            business.isOpen
              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/20 shadow-sm shadow-emerald-500/10'
              : 'bg-red-500/15 text-red-300 border border-red-400/20'
          }`}>
            <div className={`w-1.5 h-1.5 rounded-full ${business.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`} />
            {business.isOpen ? 'Open' : 'Closed'}
          </div>

          <motion.button
            whileTap={{ scale: 0.75 }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavourite(business.id);
            }}
            className="w-8 h-8 rounded-full bg-black/25 backdrop-blur-xl flex items-center justify-center hover:bg-black/40 transition-all cursor-pointer border border-white/10"
          >
            <Heart
              size={14}
              className={`transition-all duration-300 ${fav ? 'text-red-400 fill-red-400 scale-110' : 'text-white/70'}`}
            />
          </motion.button>
        </div>

        {/* Bottom row: Category + Popularity */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
          <div className="px-2.5 py-1 rounded-lg bg-black/25 backdrop-blur-xl text-[11px] font-semibold text-white/90 border border-white/10 capitalize">
            {business.category}
          </div>
          {business.popularity > 85 && (
            <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/15 backdrop-blur-xl text-[10px] font-bold text-amber-300 border border-amber-400/15">
              <TrendingUp size={10} />
              Trending
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-[15px] font-bold text-white mb-1.5 group-hover:text-primary-300 transition-colors duration-300 line-clamp-1">
          {business.name}
        </h3>

        {/* Rating & Distance */}
        <div className="flex items-center gap-2.5 mb-3">
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/[0.06] border border-amber-500/10">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-xs font-bold text-amber-300">{business.rating}</span>
            <span className="text-[10px] text-surface-600">({business.reviewCount})</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin size={11} className="text-primary-400" />
            <span className="text-[11px] text-surface-500 font-medium">{business.distance} km</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={11} className="text-surface-600" />
            <span className="text-[10px] text-surface-600">{business.openTime}</span>
          </div>
        </div>

        {/* Address */}
        <p className="text-[11px] text-surface-600 mb-4 line-clamp-1">{business.address}</p>

        {/* CTA */}
        <Link
          to={`/business/${business.id}`}
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold transition-all group/btn relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.08), rgba(236, 72, 153, 0.05))',
            border: '1px solid rgba(99, 102, 241, 0.15)',
            color: '#a5b4fc',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'linear-gradient(135deg, #6366f1, #ec4899)';
            e.currentTarget.style.color = 'white';
            e.currentTarget.style.borderColor = 'transparent';
            e.currentTarget.style.boxShadow = '0 8px 25px rgba(99, 102, 241, 0.3)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(99, 102, 241, 0.08), rgba(236, 72, 153, 0.05))';
            e.currentTarget.style.color = '#a5b4fc';
            e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.15)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          View Catalogue
          <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
