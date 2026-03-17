import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MessageCircle, Phone, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface DirectOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    name: string;
    price: number;
    img: string;
  } | null;
}

export const DirectOrderModal: React.FC<DirectOrderModalProps> = ({ isOpen, onClose, product }) => {
  const { isOfferActivated } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!product) return null;

  const subtotal = product.price * quantity;
  const discount = isOfferActivated && subtotal >= 800 ? 100 : 0;
  const total = subtotal - discount;

  const handleWhatsAppOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('Please enter your name and phone number');
      return;
    }

    setIsSubmitting(true);

    try {
      // Log order to backend
      await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          amount: total,
          items: [{ name: product.name, quantity, price: product.price }]
        })
      });

      const message = `Hi, I want to order this cake directly:\n\n*${product.name}*\nQuantity: ${quantity}\nPrice: ₹${product.price} each\nSubtotal: ₹${subtotal}${discount > 0 ? `\nDiscount: ₹${discount}` : ''}\n*Total Amount: ₹${total}*\n\n*Customer Details:*\nName: ${name}\nPhone: ${phone}\n\nPlease confirm my order.`;
      
      window.open(`https://wa.me/919431315515?text=${encodeURIComponent(message)}`, '_blank');
      onClose();
    } catch (error) {
      console.error('Error submitting order:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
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
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[150]"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md bg-white z-[160] rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            <div className="relative h-48">
              <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md hover:bg-white/40 rounded-full text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-6 left-8">
                <h3 className="text-white text-2xl font-serif font-bold">{product.name}</h3>
                <p className="text-gold font-bold text-xl">₹{product.price}</p>
              </div>
            </div>

            <div className="p-8">
              <h4 className="text-lg font-serif font-bold mb-6 text-ink">Quick Order Details</h4>
              <form onSubmit={handleWhatsAppOrder} className="space-y-4">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Enter Your Name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-gold outline-none transition-all"
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="tel" 
                    placeholder="Enter Phone Number"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-gold outline-none transition-all"
                  />
                </div>

                <div className="flex items-center justify-between bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <span className="text-sm font-medium text-gray-600">Quantity</span>
                  <div className="flex items-center gap-4">
                    <button 
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm text-gold font-bold"
                    >
                      -
                    </button>
                    <span className="font-bold text-lg">{quantity}</span>
                    <button 
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow-sm text-gold font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-bold text-ink">₹{subtotal}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between items-center text-gold">
                    <span className="text-sm">Offer Discount</span>
                    <span className="font-bold">-₹{discount}</span>
                  </div>
                )}

                <div className="flex justify-between items-center pb-4 border-t border-gray-100 pt-2">
                  <span className="text-gray-500">Total Amount</span>
                  <span className="text-2xl font-bold text-ink">₹{total}</span>
                </div>
                
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gold text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-gold/90 transition-all shadow-xl disabled:opacity-50"
                >
                  <MessageCircle className="w-6 h-6" />
                  {isSubmitting ? 'Processing...' : 'Order Now on WhatsApp'}
                </button>
                <p className="text-[10px] text-center text-gray-400 mt-4">
                  By clicking, you will be redirected to WhatsApp to confirm your order.
                </p>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
