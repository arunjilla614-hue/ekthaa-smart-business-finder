import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, CreditCard, Wallet, Smartphone, Building2,
  MapPin, User, Phone, Mail, ShieldCheck, Truck,
  Clock, ChevronRight, CheckCircle2, PartyPopper, Gift
} from 'lucide-react';
import { useCart } from '../context/CartContext';

const paymentMethods = [
  { id: 'upi', name: 'UPI', icon: Smartphone, description: 'Google Pay, PhonePe, Paytm', color: 'from-violet-500 to-purple-600' },
  { id: 'card', name: 'Card', icon: CreditCard, description: 'Credit / Debit Card', color: 'from-blue-500 to-cyan-500' },
  { id: 'wallet', name: 'Wallet', icon: Wallet, description: 'Ekthaa Wallet ₹2,450', color: 'from-emerald-500 to-green-600' },
  { id: 'cod', name: 'COD', icon: Building2, description: 'Cash on Delivery', color: 'from-amber-500 to-orange-500' },
];

export default function CheckoutModal() {
  const { isCheckoutOpen, setIsCheckoutOpen, cartItems, cartTotal, cartSavings, placeOrder, selectedLocation } = useCart();
  const [step, setStep] = useState(1);
  const [selectedPayment, setSelectedPayment] = useState('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
  });

  const deliveryFee = cartTotal > 500 ? 0 : 40;
  const grandTotal = cartTotal + deliveryFee;

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const canProceedStep1 = formData.name && formData.phone && formData.address;

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      placeOrder({
        ...formData,
        paymentMethod: selectedPayment,
        deliveryFee,
        grandTotal,
      });
      setIsProcessing(false);
      setStep(1);
      setFormData({ name: '', phone: '', email: '', address: '' });
    }, 2000);
  };

  if (!isCheckoutOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] modal-backdrop flex items-center justify-center p-4"
        onClick={() => { setIsCheckoutOpen(false); setStep(1); }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={e => e.stopPropagation()}
          className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl no-scrollbar"
          style={{
            background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.98) 0%, rgba(10, 8, 30, 0.99) 100%)',
            border: '1px solid rgba(99, 102, 241, 0.15)',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(99, 102, 241, 0.08)',
          }}
        >
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between p-5 border-b border-white/5" style={{ background: 'rgba(15, 23, 42, 0.95)', backdropFilter: 'blur(20px)' }}>
            <div>
              <h2 className="text-lg font-bold text-white">Checkout</h2>
              <p className="text-xs text-surface-500">Step {step} of 2</p>
            </div>
            <div className="flex items-center gap-3">
              {/* Progress dots */}
              <div className="flex items-center gap-1.5">
                <div className={`w-8 h-1.5 rounded-full transition-all duration-500 ${step >= 1 ? 'bg-primary-500' : 'bg-white/10'}`} />
                <div className={`w-8 h-1.5 rounded-full transition-all duration-500 ${step >= 2 ? 'bg-primary-500' : 'bg-white/10'}`} />
              </div>
              <button
                onClick={() => { setIsCheckoutOpen(false); setStep(1); }}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={16} className="text-surface-400" />
              </button>
            </div>
          </div>

          {/* Step 1: Delivery Details */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="p-5 space-y-4"
            >
              {/* Delivery Location */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-primary-500/5 border border-primary-500/10">
                <div className="w-9 h-9 rounded-lg bg-primary-500/15 flex items-center justify-center">
                  <MapPin size={16} className="text-primary-400" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-surface-500">Delivering to</p>
                  <p className="text-sm font-semibold text-white">{selectedLocation.name}, {selectedLocation.state}</p>
                </div>
                <Truck size={16} className="text-primary-400" />
              </div>

              {/* Form */}
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-surface-400 mb-1.5 block">Full Name *</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500" />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={e => handleInputChange('name', e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full pl-10 pr-4 py-3 rounded-xl input-premium text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-surface-400 mb-1.5 block">Phone Number *</label>
                  <div className="relative">
                    <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={e => handleInputChange('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full pl-10 pr-4 py-3 rounded-xl input-premium text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-surface-400 mb-1.5 block">Email (optional)</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={e => handleInputChange('email', e.target.value)}
                      placeholder="your@email.com"
                      className="w-full pl-10 pr-4 py-3 rounded-xl input-premium text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-surface-400 mb-1.5 block">Delivery Address *</label>
                  <textarea
                    value={formData.address}
                    onChange={e => handleInputChange('address', e.target.value)}
                    placeholder="House no, Street, Landmark..."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl input-premium text-sm resize-none"
                  />
                </div>
              </div>

              {/* Delivery time */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                <Clock size={16} className="text-emerald-400" />
                <div>
                  <p className="text-xs text-surface-400">Estimated Delivery</p>
                  <p className="text-sm font-semibold text-emerald-300">30-45 minutes</p>
                </div>
              </div>

              {/* Continue button */}
              <button
                onClick={() => canProceedStep1 && setStep(2)}
                disabled={!canProceedStep1}
                className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  canProceedStep1
                    ? 'btn-primary'
                    : 'bg-white/5 text-surface-600 cursor-not-allowed'
                }`}
              >
                Continue to Payment
                <ChevronRight size={16} />
              </button>
            </motion.div>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="p-5 space-y-4"
            >
              {/* Payment methods */}
              <div>
                <h3 className="text-sm font-semibold text-white mb-3">Select Payment Method</h3>
                <div className="space-y-2">
                  {paymentMethods.map(method => {
                    const Icon = method.icon;
                    const isSelected = selectedPayment === method.id;
                    return (
                      <motion.button
                        key={method.id}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedPayment(method.id)}
                        className={`w-full flex items-center gap-3 p-3.5 rounded-xl transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-primary-500/10 border-primary-500/30 border'
                            : 'bg-white/3 border border-white/5 hover:bg-white/5'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center`}>
                          <Icon size={18} className="text-white" />
                        </div>
                        <div className="flex-1 text-left">
                          <p className="text-sm font-semibold text-white">{method.name}</p>
                          <p className="text-xs text-surface-500">{method.description}</p>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                          isSelected ? 'border-primary-400' : 'border-surface-600'
                        }`}>
                          {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-primary-400" />}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Order Summary */}
              <div className="space-y-2 p-4 rounded-xl bg-white/3 border border-white/5">
                <h3 className="text-sm font-semibold text-white mb-2">Order Summary</h3>
                {cartItems.map(item => (
                  <div key={item.id} className="flex items-center justify-between py-1.5">
                    <span className="text-xs text-surface-400">{item.name} × {item.quantity}</span>
                    <span className="text-xs font-medium text-surface-300">₹{item.price * item.quantity}</span>
                  </div>
                ))}
                <div className="divider-gradient my-2" />
                <div className="flex justify-between">
                  <span className="text-xs text-surface-500">Subtotal</span>
                  <span className="text-sm font-medium text-white">₹{cartTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-xs text-surface-500">Delivery</span>
                  <span className={`text-sm font-medium ${deliveryFee === 0 ? 'text-emerald-400' : 'text-white'}`}>
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>
                {cartSavings > 0 && (
                  <div className="flex justify-between">
                    <span className="text-xs text-emerald-400 flex items-center gap-1"><Gift size={12} /> Savings</span>
                    <span className="text-sm font-medium text-emerald-400">-₹{cartSavings}</span>
                  </div>
                )}
                <div className="divider-gradient my-2" />
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-white">Total</span>
                  <span className="text-xl font-extrabold gradient-text-static">₹{grandTotal}</span>
                </div>
              </div>

              {/* Secure badge */}
              <div className="flex items-center justify-center gap-2 text-xs text-surface-500">
                <ShieldCheck size={14} className="text-emerald-400" />
                <span>Secured by 256-bit SSL encryption</span>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="px-5 py-3 rounded-xl bg-white/5 text-surface-400 text-sm font-medium hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl btn-accent text-sm relative overflow-hidden"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Place Order • ₹{grandTotal}
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
