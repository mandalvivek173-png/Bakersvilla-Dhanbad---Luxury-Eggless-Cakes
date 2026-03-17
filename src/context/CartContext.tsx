import React, { createContext, useContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';

interface CartItem {
  name: string;
  price: number;
  img: string;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (name: string) => void;
  updateQuantity: (name: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  discount: number;
  total: number;
  isFirstOrder: boolean;
  setIsFirstOrder: (val: boolean) => void;
  isOfferActivated: boolean;
  setIsOfferActivated: (val: boolean) => void;
  isCartOpen: boolean;
  setIsCartOpen: (val: boolean) => void;
  phoneNumber: string;
  setPhoneNumber: (val: string) => void;
  customerName: string;
  setCustomerName: (val: string) => void;
  couponCode: string;
  setCouponCode: (val: string) => void;
  couponError: string;
  applyCoupon: (code: string) => void;
  validatePhone: () => Promise<boolean>;
  submitOrder: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isFirstOrder, setIsFirstOrder] = useState(false);
  const [isOfferActivated, setIsOfferActivated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');

  // Check for coupon cookie on mount
  useEffect(() => {
    const used = Cookies.get('FIRST100_USED');
    if (used) {
      // If cookie exists, they can't use the coupon again
    }
  }, []);

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCart(prev => {
      const existing = prev.find(i => i.name === item.name);
      if (existing) {
        return prev.map(i => i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (name: string) => {
    setCart(prev => prev.filter(i => i.name !== name));
  };

  const updateQuantity = (name: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(name);
      return;
    }
    setCart(prev => prev.map(i => i.name === name ? { ...i, quantity } : i));
  };

  const clearCart = () => setCart([]);

  const applyCoupon = (code: string) => {
    if (code.toUpperCase() === 'FIRST100') {
      const used = Cookies.get('FIRST100_USED');
      if (used) {
        setCouponError('Offer already used');
        return;
      }
      setCouponCode('FIRST100');
      setCouponError('');
    } else {
      setCouponError('Invalid coupon code');
    }
  };

  const validatePhone = async () => {
    if (!phoneNumber || phoneNumber.length < 10) return false;
    try {
      const res = await fetch(`/api/check-phone/${phoneNumber}`);
      const { exists } = await res.json();
      if (exists) {
        setIsFirstOrder(false);
        setCouponError('Offer valid for first-time customers only');
        return false;
      } else {
        setIsFirstOrder(true);
        setCouponError('');
        return true;
      }
    } catch (e) {
      console.error(e);
      return false;
    }
  };

  const submitOrder = async () => {
    try {
      await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: customerName,
          phone: phoneNumber,
          amount: total,
          items: cart.map(i => `${i.name} x${i.quantity}`)
        })
      });
      
      // If coupon was used, set cookie for 30 days
      if (couponCode === 'FIRST100' || isFirstOrder) {
        Cookies.set('FIRST100_USED', 'true', { expires: 30 });
      }
      
      clearCart();
      setPhoneNumber('');
      setCustomerName('');
      setCouponCode('');
      setIsFirstOrder(false);
    } catch (e) {
      console.error(e);
    }
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discount = ((isFirstOrder || isOfferActivated) && subtotal >= 800) || (couponCode === 'FIRST100' && subtotal >= 800) ? 100 : 0;
  const total = subtotal - discount;

  return (
    <CartContext.Provider value={{ 
      cart, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart,
      subtotal,
      discount,
      total,
      isFirstOrder,
      setIsFirstOrder,
      isOfferActivated,
      setIsOfferActivated,
      isCartOpen,
      setIsCartOpen,
      phoneNumber,
      setPhoneNumber,
      customerName,
      setCustomerName,
      couponCode,
      setCouponCode,
      couponError,
      applyCoupon,
      validatePhone,
      submitOrder
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
