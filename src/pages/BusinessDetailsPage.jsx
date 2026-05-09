import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Star, MapPin, Phone, Clock, Heart,
  ShoppingCart, Share2, Navigation, ExternalLink, Copy, CheckCircle2
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { SkeletonProductCard } from '../components/SkeletonCard';
import { businesses } from '../data/mockData';
import { useCart } from '../context/CartContext';

export default function BusinessDetailsPage() {
  const { id } = useParams();
  const { isFavourite, toggleFavourite, cartCount, cartTotal, setIsCartOpen, selectedLocation } = useCart();
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('catalogue');
  const [copied, setCopied] = useState(false);

  const business = businesses.find(b => b.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, [id]);

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: business?.name, text: business?.description, url });
    } else {
      navigator.clipboard?.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!business) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center mb-5"
        >
          <span className="text-5xl">🔍</span>
        </motion.div>
        <h2 className="text-2xl font-extrabold text-white mb-2">Business not found</h2>
        <p className="text-sm text-surface-500 mb-6">The business you're looking for doesn't exist or has been removed.</p>
        <Link
          to="/"
          className="flex items-center gap-2 px-6 py-3 rounded-xl btn-primary text-sm"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    );
  }

  const fav = isFavourite(business.id);

  return (
    <main className="min-h-screen relative pb-24 md:pb-12">
      {/* Banner */}
      <div className="relative h-56 sm:h-72 md:h-80 lg:h-[420px] overflow-hidden">
        <motion.img
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          src={business.banner}
          alt={business.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to top, rgba(6, 9, 24, 1) 0%, rgba(6, 9, 24, 0.6) 40%, rgba(6, 9, 24, 0.2) 70%, rgba(6, 9, 24, 0.1) 100%)'
        }} />

        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
          <Link
            to="/"
            className="w-10 h-10 rounded-xl bg-black/25 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-black/40 transition-all group"
          >
            <ArrowLeft size={17} className="text-white group-hover:-translate-x-0.5 transition-transform" />
          </Link>

          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => toggleFavourite(business.id)}
              className="w-10 h-10 rounded-xl bg-black/25 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-black/40 transition-all cursor-pointer"
            >
              <Heart
                size={17}
                className={`transition-all duration-300 ${fav ? 'text-red-400 fill-red-400' : 'text-white'}`}
              />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={handleShare}
              className="w-10 h-10 rounded-xl bg-black/25 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-black/40 transition-all cursor-pointer"
            >
              {copied ? <CheckCircle2 size={17} className="text-emerald-400" /> : <Share2 size={17} className="text-white" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Business Info */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="glass rounded-2xl p-5 sm:p-7 mb-6"
        >
          {/* Status + Category */}
          <div className="flex items-center gap-2 mb-3">
            <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${
              business.isOpen
                ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/15'
                : 'bg-red-500/10 text-red-300 border border-red-500/15'
            }`}>
              <div className={`w-1.5 h-1.5 rounded-full ${business.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`} />
              {business.isOpen ? 'Open Now' : 'Closed'}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-primary-500/8 border border-primary-500/15 text-[11px] font-bold text-primary-300 capitalize">
              {business.category}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.05] text-[11px] font-medium text-surface-500">
              📍 {selectedLocation.name}
            </span>
          </div>

          {/* Name */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-3 tracking-tight">{business.name}</h1>

          {/* Rating */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/[0.06] border border-amber-500/15">
              <Star size={15} className="text-amber-400 fill-amber-400" />
              <span className="text-sm font-extrabold text-amber-300">{business.rating}</span>
            </div>
            <span className="text-xs text-surface-500 font-medium">{business.reviewCount} reviews</span>
            <div className="w-px h-4 bg-white/[0.06]" />
            <div className="flex items-center gap-1">
              <Navigation size={13} className="text-primary-400" />
              <span className="text-xs text-surface-400 font-medium">{business.distance} km away</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-surface-400 leading-relaxed mb-5">{business.description}</p>

          {/* Info pills */}
          <div className="flex flex-wrap gap-2.5">
            <a href={`https://maps.google.com/?q=${encodeURIComponent(business.address)}`} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-primary-500/5 hover:border-primary-500/15 transition-all group cursor-pointer"
            >
              <MapPin size={14} className="text-primary-400 flex-shrink-0" />
              <span className="text-xs text-surface-300">{business.address}</span>
              <ExternalLink size={10} className="text-surface-600 group-hover:text-primary-400 transition-colors" />
            </a>
            <a href={`tel:${business.phone}`}
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-emerald-500/5 hover:border-emerald-500/15 transition-all cursor-pointer"
            >
              <Phone size={14} className="text-emerald-400 flex-shrink-0" />
              <span className="text-xs text-surface-300">{business.phone}</span>
            </a>
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
              <Clock size={14} className="text-amber-400 flex-shrink-0" />
              <span className="text-xs text-surface-300">{business.openTime} - {business.closeTime}</span>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.02] border border-white/[0.04] mb-6 max-w-xs">
          {['catalogue', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 capitalize cursor-pointer ${
                activeTab === tab
                  ? 'btn-primary shadow-lg'
                  : 'text-surface-500 hover:text-white hover:bg-white/[0.03]'
              }`}
            >
              {tab === 'catalogue' ? `Products (${business.products.length})` : `Reviews (${business.reviews.length})`}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'catalogue' ? (
            <motion.div
              key="catalogue"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {isLoading ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <SkeletonProductCard key={i} />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {business.products.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      businessName={business.name}
                      index={index}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="reviews"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              {/* Review summary */}
              <div className="glass rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-6 mb-2">
                <div className="text-center sm:pr-6 sm:border-r sm:border-white/5">
                  <div className="text-5xl font-extrabold text-white mb-1">{business.rating}</div>
                  <div className="flex items-center gap-0.5 justify-center mb-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={`${i < Math.round(business.rating) ? 'text-amber-400 fill-amber-400' : 'text-surface-700'}`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-surface-500">{business.reviewCount} reviews</p>
                </div>

                <div className="flex-1 w-full space-y-2">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const count = business.reviews.filter(r => r.rating === star).length;
                    const percentage = business.reviews.length > 0 ? (count / business.reviews.length) * 100 : 0;
                    return (
                      <div key={star} className="flex items-center gap-2.5">
                        <span className="text-xs text-surface-500 w-3 font-medium">{star}</span>
                        <Star size={11} className="text-amber-400 fill-amber-400" />
                        <div className="flex-1 h-2 rounded-full bg-white/[0.03] overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500 progress-bar"
                          />
                        </div>
                        <span className="text-xs text-surface-600 w-5 text-right font-medium">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Individual reviews */}
              {business.reviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                  className="glass-card rounded-2xl p-5 hover-card"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 via-purple-500 to-accent-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-lg shadow-primary-500/15">
                      {review.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-sm font-bold text-white">{review.user}</h4>
                        <span className="text-[11px] text-surface-600">{review.date}</span>
                      </div>
                      <div className="flex items-center gap-0.5 mb-2.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            className={`${i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-surface-700'}`}
                          />
                        ))}
                      </div>
                      <p className="text-[13px] text-surface-400 leading-relaxed">{review.comment}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sticky bottom cart bar - mobile */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 22, stiffness: 250 }}
            className="fixed bottom-0 left-0 right-0 z-30 p-3 md:hidden"
          >
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-full flex items-center justify-between px-5 py-4 rounded-2xl text-white cursor-pointer active:scale-[0.98] transition-transform relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #ec4899 100%)',
                boxShadow: '0 -4px 30px rgba(99, 102, 241, 0.3), 0 8px 25px rgba(0, 0, 0, 0.3)',
              }}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <ShoppingCart size={20} />
                  <span className="absolute -top-2 -right-2.5 min-w-[18px] h-[18px] rounded-full bg-white text-primary-600 text-[10px] font-extrabold flex items-center justify-center px-1">
                    {cartCount}
                  </span>
                </div>
                <span className="text-sm font-bold">View Cart</span>
              </div>
              <span className="text-base font-extrabold">₹{cartTotal}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
