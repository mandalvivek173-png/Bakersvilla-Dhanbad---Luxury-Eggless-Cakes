import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Plus, Minus, MessageCircle, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Cart: React.FC<CartProps> = ({ isOpen, onClose }) => {
  const { 
    cart, 
    updateQuantity, 
    removeFromCart, 
    subtotal, 
    discount, 
    total,
    phoneNumber,
    setPhoneNumber,
    customerName,
    setCustomerName,
    couponCode,
    couponError,
    applyCoupon,
    validatePhone,
    submitOrder
  } = useCart();

  const [localCoupon, setLocalCoupon] = React.useState('');

  const handleOrder = async () => {
    if (!customerName || !phoneNumber) {
      alert('Please enter your name and phone number');
      return;
    }
    await submitOrder();
    const message = `Hi, I want to place an order:\n\n${cart.map(i => `- ${i.name} (x${i.quantity})`).join('\n')}\n\nYour total is: ₹${subtotal}${discount > 0 ? `\nDiscount applied: ₹${discount}\nFinal amount: ₹${total}` : `\nFinal amount: ₹${total}`}\n\nCustomer: ${customerName}\nPhone: ${phoneNumber}`;
    window.open(`https://wa.me/919431315515?text=${encodeURIComponent(message)}`, '_blank');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[120] shadow-xl border-l border-gray-100 flex flex-col"
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-gold" />
                <h2 className="text-xl font-serif font-bold">Your Cart</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-10 h-10 text-gray-300" />
                  </div>
                  <p className="text-gray-500">Your cart is empty</p>
                  <button 
                    onClick={onClose}
                    className="text-gold font-bold hover:underline"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-6">
                    {cart.map((item) => (
                      <div key={item.name} className="flex gap-4">
                        <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                          <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-serif font-bold">{item.name}</h3>
                            <button 
                              onClick={() => removeFromCart(item.name)}
                              className="text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3 bg-gray-50 px-3 py-1 rounded-lg">
                              <button onClick={() => updateQuantity(item.name, item.quantity - 1)} className="text-gray-500 hover:text-gold">
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.name, item.quantity + 1)} className="text-gray-500 hover:text-gold">
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="font-bold">₹{item.price * item.quantity}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-gray-100 space-y-4">
                    <h4 className="font-serif font-bold text-lg">Checkout Details</h4>
                    <div className="space-y-3">
                      <input 
                        type="text" 
                        placeholder="Your Name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold outline-none transition-colors"
                      />
                      <div className="relative">
                        <input 
                          type="tel" 
                          placeholder="Phone Number"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          onBlur={validatePhone}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold outline-none transition-colors"
                        />
                        <p className="text-[10px] text-gray-400 mt-1">We check if you're a first-time customer for the discount!</p>
                      </div>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          placeholder="Coupon Code (e.g. FIRST100)"
                          value={localCoupon}
                          onChange={(e) => setLocalCoupon(e.target.value)}
                          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-gold outline-none transition-colors"
                        />
                        <button 
                          onClick={() => applyCoupon(localCoupon)}
                          className="bg-ink text-white px-4 py-3 rounded-xl font-bold text-sm"
                        >
                          Apply
                        </button>
                      </div>
                      {couponError && <p className="text-red-500 text-xs font-medium">{couponError}</p>}
                      {couponCode && <p className="text-emerald-600 text-xs font-medium">Coupon {couponCode} applied!</p>}
                    </div>
                  </div>
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-gray-50 border-t border-gray-100 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-medium">
                      <span>First Order Discount (₹800+)</span>
                      <span>-₹{discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xl font-bold pt-2 border-t border-gray-200">
                    <span>Total</span>
                    <span>₹{total}</span>
                  </div>
                </div>

                <button 
                  onClick={handleOrder}
                  className="w-full bg-gold text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gold/90 transition-all shadow-lg"
                >
                  <MessageCircle className="w-5 h-5" />
                  Order on WhatsApp
                </button>
                <p className="text-[10px] text-center text-gray-400">
                  *T&C Apply: Offer valid once per customer on orders above ₹800 only.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
