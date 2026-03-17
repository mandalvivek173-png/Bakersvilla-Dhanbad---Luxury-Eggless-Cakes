import { Routes, Route, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  Instagram, 
  Phone, 
  MessageCircle, 
  Star, 
  MapPin, 
  Clock, 
  Menu,
  X,
  Award,
  ChevronDown,
  Cake
} from "lucide-react";
import { useState, useEffect } from "react";

// Pages
import Home from "./pages/Home";
import LocalPage from "./pages/LocalPage";
import CategoryPage from "./pages/CategoryPage";
import CRM from "./pages/CRM";
import { CartProvider, useCart } from "./context/CartContext";
import { Cart } from "./components/Cart";
import { ShoppingBag } from "lucide-react";

// --- Common Components ---

const Navbar = ({ onOpenCart }: { onOpenCart: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cart } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Premium Collection", href: "/premium-collection-dhanbad" },
    { name: "Local SEO", href: "/local-seo-dhanbad" },
    { name: "Birthday Cakes", href: "/birthday-cakes-dhanbad" },
    { name: "Wedding Cakes", href: "/wedding-cakes-dhanbad" },
  ];

  const isDark = isScrolled || location.pathname !== "/";

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isDark ? "bg-white/90 backdrop-blur-md py-3 shadow-md border-b border-gray-100" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex flex-col">
          <span className={`text-xl md:text-2xl font-serif font-bold tracking-wider ${isDark ? "text-ink" : "text-white"}`}>BAKERSVILLA</span>
          <span className={`text-[10px] tracking-[0.2em] uppercase text-gold`}>Dhanbad by Nikita</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href} 
              className={`text-sm font-medium tracking-wide hover:text-gold transition-colors ${isDark ? "text-ink" : "text-white"}`}
            >
              {link.name}
            </Link>
          ))}
          <button 
            onClick={onOpenCart}
            className={`relative p-2 hover:text-gold transition-colors ${isDark ? "text-ink" : "text-white"}`}
          >
            <ShoppingBag className="w-6 h-6" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cart.reduce((acc, i) => acc + i.quantity, 0)}
              </span>
            )}
          </button>
          <a 
            href="https://wa.me/919431315515?text=Hi, I want to order a cake from Bakersvilla Dhanbad"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-gold/90 transition-all shadow-lg"
          >
            Order Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 lg:hidden">
          <button 
            onClick={onOpenCart}
            className={`relative p-2 ${isDark ? "text-ink" : "text-white"}`}
          >
            <ShoppingBag className="w-6 h-6" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cart.reduce((acc, i) => acc + i.quantity, 0)}
              </span>
            )}
          </button>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className={isDark ? "text-ink" : "text-white"} /> : <Menu className={isDark ? "text-ink" : "text-white"} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-6 px-6 flex flex-col space-y-4 lg:hidden overflow-hidden"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.href} 
                className="text-ink text-lg font-medium border-b border-gray-100 pb-2"
              >
                {link.name}
              </Link>
            ))}
            <a 
              href="https://wa.me/919431315515?text=Hi, I want to order a cake from Bakersvilla Dhanbad"
              className="bg-gold text-white text-center py-3 rounded-xl font-bold"
            >
              Order on WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "How do I order a custom cake?",
      a: "You can order by clicking the 'Order on WhatsApp' button. Share your preferred design, flavor, and date, and we'll guide you through the process."
    },
    {
      q: "Do you offer home delivery in Dhanbad?",
      a: "Yes, we offer home delivery across Dhanbad. Delivery charges may apply based on your location."
    },
    {
      q: "Are all your cakes eggless?",
      a: "Absolutely! Bakersvilla specializes in 100% eggless, pure vegetarian cakes and desserts."
    },
    {
      q: "How much notice do you need for a designer cake?",
      a: "For custom designer cakes, we recommend ordering at least 24-48 hours in advance to ensure the best quality and detail."
    }
  ];

  return (
    <div className="mb-16 border-b border-white/10 pb-16">
      <h4 className="text-xl font-serif mb-8 text-center">Frequently Asked Questions</h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="border border-white/10 rounded-2xl overflow-hidden">
            <button 
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors"
            >
              <span className="font-medium text-sm">{faq.q}</span>
              <ChevronDown className={`w-4 h-4 text-gold transition-transform ${openIndex === idx ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {openIndex === idx && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-5 pt-0 text-white/50 text-sm leading-relaxed">
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-ink text-white pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <FAQ />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex flex-col">
              <span className="text-2xl font-serif font-bold tracking-wider">BAKERSVILLA</span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-gold">Dhanbad by Nikita</span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed">
              Premium luxury cake brand in Dhanbad specializing in eggless designer cakes, customized cakes, and desserts.
            </p>
            <div className="flex space-x-4">
              <a href="https://instagram.com/bakersvilla_kolkata.dhanbad" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://wa.me/919431315515" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link to="/local-seo-dhanbad" className="hover:text-gold transition-colors">Local SEO Page</Link></li>
              <li><Link to="/birthday-cakes-dhanbad" className="hover:text-gold transition-colors">Birthday Cakes</Link></li>
              <li><Link to="/wedding-cakes-dhanbad" className="hover:text-gold transition-colors">Wedding Cakes</Link></li>
              <li><Link to="/crm" className="hover:text-gold transition-colors">Admin Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold shrink-0" />
                <span>Bakersvilla_dhanbad by Nikita, Grewal Apartment, Bekarbandh, Dhanbad, Jharkhand 828130</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <a href="tel:09431315515" className="hover:text-gold transition-colors">094313 15515</a>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-gold shrink-0" />
                <span>Open till 8:00 PM</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Order Now</h4>
            <p className="text-white/50 text-sm mb-6">Ready to make your celebration special? Order your custom cake today.</p>
            <a 
              href="https://wa.me/919431315515?text=Hi, I want to order a cake from Bakersvilla Dhanbad"
              className="inline-block w-full bg-gold text-white text-center py-4 rounded-xl font-bold hover:bg-gold/90 transition-all"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 text-center">
          <p className="text-white/30 text-xs mb-4">
            Best eggless cake shop in Dhanbad | Custom cakes in Dhanbad | Birthday cake delivery Dhanbad
          </p>
          <p className="text-white/20 text-[10px] uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Bakersvilla Dhanbad by Nikita. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col space-y-4">
      <motion.a 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        href="tel:09431315515"
        className="w-14 h-14 bg-ink text-white rounded-full flex items-center justify-center shadow-xl border border-white/10"
      >
        <Phone className="w-6 h-6" />
      </motion.a>
      <motion.a 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        href="https://wa.me/919431315515?text=Hi, I want to order a cake from Bakersvilla Dhanbad"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-xl"
      >
        <MessageCircle className="w-8 h-8" />
      </motion.a>
    </div>
  );
};

const UrgencyBanner = () => {
  return (
    <div className="bg-gold text-white py-2 text-center text-xs font-bold tracking-widest uppercase z-[60] relative">
      Order your custom cake 24 hours in advance for the best quality in Dhanbad
    </div>
  );
};

const OfferPopup = () => {
  const [show, setShow] = useState(false);
  const { isOfferActivated, setIsOfferActivated } = useCart();

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 10000);
    return () => clearTimeout(timer);
  }, []);

  const handleClaim = () => {
    setIsOfferActivated(true);
    const gallery = document.getElementById('gallery');
    if (gallery) {
      gallery.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!show) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="fixed bottom-24 left-6 z-[100] max-w-xs bg-white p-6 rounded-3xl shadow-xl border border-gold/10"
    >
      <button onClick={() => setShow(false)} className="absolute top-4 right-4 text-gray-400 hover:text-ink">
        <X className="w-4 h-4" />
      </button>
      
      <AnimatePresence mode="wait">
        {!isOfferActivated ? (
          <motion.div
            key="offer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="text-gold mb-2">
              <Award className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-serif mb-2">🎉 Special Offer!</h4>
            <div className="text-gray-600 text-sm space-y-2 mb-4">
              <p className="font-bold text-ink">🎉 Flat ₹100 OFF on your first order!</p>
              <ul className="space-y-1 text-xs list-disc pl-4">
                <li>Minimum order value: ₹800</li>
                <li>Valid for first-time customers only</li>
                <li>One-time use per customer</li>
              </ul>
              <p className="text-[10px] pt-2 border-t border-gray-100">
                *T&C Apply: Offer valid once per customer on orders above ₹800 only.
              </p>
            </div>
            <button 
              onClick={handleClaim}
              className="inline-block w-full bg-gold text-white text-center py-3 rounded-xl text-sm font-bold hover:bg-gold/90 transition-all"
            >
              Claim on WhatsApp
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="claimed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-2"
          >
            <div className="text-gold mb-4 flex justify-center">
              <Cake className="w-12 h-12 animate-bounce" />
            </div>
            <h4 className="text-lg font-bold mb-2">Offer Activated! 🎁</h4>
            <p className="text-sm text-gray-600 mb-4">
              Please <span className="text-gold font-bold">select your first order</span> from the gallery below to apply your ₹100 discount.
            </p>
            <button 
              onClick={() => setShow(false)}
              className="text-xs text-gray-400 hover:text-ink underline"
            >
              I'll choose later
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// --- Main App ---

function MainApp() {
  const { isCartOpen, setIsCartOpen } = useCart();

  return (
    <div className="relative">
      <UrgencyBanner />
      <Navbar onOpenCart={() => setIsCartOpen(true)} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/local-seo-dhanbad" element={<LocalPage />} />
        <Route path="/crm" element={<CRM />} />
        <Route path="/:slug" element={<CategoryPage />} />
      </Routes>
      <Footer />
      <FloatingButtons />
      <OfferPopup />
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <MainApp />
    </CartProvider>
  );
}
