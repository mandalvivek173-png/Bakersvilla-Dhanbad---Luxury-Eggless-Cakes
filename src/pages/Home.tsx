import { motion, AnimatePresence } from "motion/react";
import { 
  Instagram, 
  Phone, 
  MessageCircle, 
  Star, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  ChevronRight,
  Cake,
  Heart,
  Award,
  Users,
  Search,
  ChevronLeft,
  Play
} from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { DirectOrderModal } from "../components/DirectOrderModal";

// --- Components ---

export const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.ibb.co/j9YNvQjp/image-5.png" 
          alt="Best cake shop in Dhanbad - Bakersvilla" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
          loading="eager"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 mb-6">
            <Star className="w-4 h-4 text-gold fill-gold" />
            <span className="text-xs font-medium tracking-widest uppercase">⭐ 4.8 Rating | 500+ Happy Customers in Dhanbad</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-serif mb-6 leading-tight">
            Best Cake Shop in <br />
            <span className="italic text-gold text-4xl md:text-7xl">Dhanbad</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Luxury Eggless Designer Cakes for birthdays, weddings & special moments — baked fresh with love by Bakersvilla Dhanbad.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://wa.me/919431315515?text=Hi, I want to order a cake from Bakersvilla Dhanbad"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-gold text-white px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-2xl flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Order on WhatsApp
            </a>
            <Link 
              to="/designer-cakes-dhanbad"
              className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all"
            >
              View Cake Designs
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const Categories = () => {
  const categories = [
    {
      title: "Premium Collection",
      slug: "premium-collection-dhanbad",
      desc: "Our most exclusive and premium signature cake designs.",
      img: "https://i.ibb.co/j9YNvQjp/image-5.png",
      icon: "💎"
    },
    {
      title: "Birthday Cakes",
      slug: "birthday-cakes-dhanbad",
      desc: "Make every celebration unforgettable with custom designs.",
      img: "https://i.ibb.co/HTLB88nT/image-1.png",
      icon: "🎂"
    },
    {
      title: "Wedding Cakes",
      slug: "wedding-cakes-dhanbad",
      desc: "Elegant, premium cakes crafted for your special day.",
      img: "https://i.ibb.co/6cKYG6gp/image-3.png",
      icon: "💍"
    },
    {
      title: "Kids Theme Cakes",
      slug: "kids-theme-cakes-dhanbad",
      desc: "Cartoon, animal & creative cakes kids love.",
      img: "https://i.ibb.co/Jw9MndNV/image-4.png",
      icon: "🧸"
    },
    {
      title: "Designer Cakes",
      slug: "designer-cakes-dhanbad",
      desc: "Luxury cakes designed exactly how you imagine.",
      img: "https://i.ibb.co/0RngnDYr/image.png",
      icon: "✨"
    },
    {
      title: "Brownies & Desserts",
      slug: "desserts-dhanbad",
      desc: "Fresh, rich and indulgent treats.",
      img: "https://i.ibb.co/5hm507Xj/image-2.png",
      icon: "🍫"
    }
  ];

  return (
    <section id="categories" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Our Signature Creations</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Handcrafted with the finest ingredients, our cakes are designed to be the centerpiece of your celebration in Dhanbad.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <motion.div 
              key={cat.title}
              whileHover={{ y: -10 }}
              className="group relative h-[400px] overflow-hidden rounded-3xl shadow-lg"
            >
              <img 
                src={cat.img} 
                alt={`${cat.title} in Dhanbad`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <span className="text-3xl mb-4 block">{cat.icon}</span>
                <h3 className="text-2xl text-white mb-2">{cat.title}</h3>
                <p className="text-white/70 text-sm mb-6 line-clamp-2">{cat.desc}</p>
                <Link 
                  to={`/${cat.slug}`} 
                  className="inline-flex items-center text-gold font-semibold text-sm tracking-widest uppercase group-hover:translate-x-2 transition-transform"
                >
                  Explore <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const WhyChooseUs = () => {
  const highlights = [
    {
      icon: <Cake className="w-8 h-8" />,
      title: "100% Eggless",
      desc: "Pure vegetarian cakes baked with premium ingredients."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Custom Designs",
      desc: "Your imagination, our artistry. Tailored to your theme."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Premium Quality",
      desc: "We use only the finest chocolate and fresh cream."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Happy Customers",
      desc: "Trusted by 500+ families across Dhanbad."
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl mb-4"
          >
            Why Choose Bakersvilla?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600"
          >
            The secret behind the most loved cakes in Dhanbad
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item, idx) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-cream border border-gold/10 hover:border-gold/30 transition-colors text-center"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-gold mx-auto mb-6 shadow-sm">
                {item.icon}
              </div>
              <h3 className="text-xl font-serif mb-3">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ProductGallery = () => {
  const { addToCart, setIsCartOpen } = useCart();
  const [filter, setFilter] = useState({ occasion: 'All', flavor: 'All' });
  const [search, setSearch] = useState('');
  const [directOrderProduct, setDirectOrderProduct] = useState<any>(null);

  const products = [
    { name: "Royal Chocolate Truffle", occasion: "Birthday", flavor: "Chocolate", price: 1200, img: "https://i.ibb.co/HTLB88nT/image-1.png" },
    { name: "Elegant Wedding Tier", occasion: "Wedding", flavor: "Vanilla", price: 4500, img: "https://i.ibb.co/6cKYG6gp/image-3.png" },
    { name: "Cute Teddy Bear Cake", occasion: "Kids", flavor: "Strawberry", price: 1500, img: "https://i.ibb.co/Jw9MndNV/image-4.png" },
    { name: "Golden Anniversary Cake", occasion: "Anniversary", flavor: "Butterscotch", price: 2200, img: "https://i.ibb.co/j9YNvQjp/image-5.png" },
    { name: "Dark Forest Delight", occasion: "Birthday", flavor: "Chocolate", price: 950, img: "https://i.ibb.co/0RngnDYr/image.png" },
    { name: "Rainbow Sprinkles", occasion: "Kids", flavor: "Vanilla", price: 1100, img: "https://i.ibb.co/HTLB88nT/image-1.png" },
  ];

  const filtered = products.filter(p => {
    const matchOccasion = filter.occasion === 'All' || p.occasion === filter.occasion;
    const matchFlavor = filter.flavor === 'All' || p.flavor === filter.flavor;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchOccasion && matchFlavor && matchSearch;
  });

  const occasions = ['All', 'Birthday', 'Wedding', 'Kids', 'Anniversary'];
  const flavors = ['All', 'Chocolate', 'Vanilla', 'Strawberry', 'Butterscotch'];

  return (
    <section id="gallery" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl mb-4">Our Cake Gallery</h2>
            <p className="text-gray-600">Find the perfect cake for your special occasion in Dhanbad.</p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search cakes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-full focus:border-gold outline-none transition-all"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-12">
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold ml-2">Occasion</p>
            <div className="flex flex-wrap gap-2">
              {occasions.map(o => (
                <button 
                  key={o}
                  onClick={() => setFilter(prev => ({ ...prev, occasion: o }))}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter.occasion === o ? 'bg-gold text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold ml-2">Flavor</p>
            <div className="flex flex-wrap gap-2">
              {flavors.map(f => (
                <button 
                  key={f}
                  onClick={() => setFilter(prev => ({ ...prev, flavor: f }))}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter.flavor === f ? 'bg-gold text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={product.name}
                className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100"
              >
                <div className="relative h-72 overflow-hidden">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-gold">
                    {product.flavor}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-gold font-bold mb-1">{product.occasion}</p>
                      <h3 className="text-xl font-serif">{product.name}</h3>
                    </div>
                    <p className="text-xl font-bold text-ink">₹{product.price}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button 
                      onClick={() => {
                        addToCart({ name: product.name, price: product.price, img: product.img });
                        setIsCartOpen(true);
                      }}
                      className="w-full bg-ink text-white py-4 rounded-2xl font-bold hover:bg-gold transition-colors flex items-center justify-center gap-2"
                    >
                      Add to Cart
                    </button>
                    <button 
                      onClick={() => setDirectOrderProduct(product)}
                      className="w-full border border-gold text-gold py-4 rounded-2xl font-bold hover:bg-gold hover:text-white transition-colors flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Order on WhatsApp
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        <DirectOrderModal 
          isOpen={!!directOrderProduct}
          onClose={() => setDirectOrderProduct(null)}
          product={directOrderProduct}
        />
      </div>
    </section>
  );
};

export const Testimonials = () => {
  const reviews = [
    {
      name: "Priya Sharma",
      rating: 5,
      text: "The best eggless cake I've ever had in Dhanbad! The design was exactly what I wanted for my daughter's birthday.",
      date: "2 days ago"
    },
    {
      name: "Rahul Verma",
      rating: 5,
      text: "Bakersvilla never disappoints. The chocolate truffle was rich, moist, and absolutely delicious. Highly recommended!",
      date: "1 week ago"
    },
    {
      name: "Anjali Gupta",
      rating: 5,
      text: "Ordered a wedding cake and it was the star of the show. Nikita is truly an artist. Thank you so much!",
      date: "2 weeks ago"
    }
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-ink text-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center space-x-2 bg-white/5 px-4 py-2 rounded-full border border-white/10 mb-8">
          <Star className="w-4 h-4 text-gold fill-gold" />
          <span className="text-xs font-medium tracking-widest uppercase">What Our Customers Say</span>
        </div>

        <div className="relative h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-8"
            >
              <div className="flex justify-center gap-1">
                {[...Array(reviews[current].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-gold fill-gold" />
                ))}
              </div>
              <p className="text-2xl md:text-3xl font-serif italic leading-relaxed text-white/90">
                "{reviews[current].text}"
              </p>
              <div>
                <h4 className="text-lg font-bold text-gold">{reviews[current].name}</h4>
                <p className="text-white/40 text-sm uppercase tracking-widest">{reviews[current].date}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-3 mt-12">
          {reviews.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-1.5 transition-all duration-500 rounded-full ${current === idx ? 'w-12 bg-gold' : 'w-3 bg-white/20'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export const CraftedWithPassion = () => {
  const { setIsCartOpen } = useCart();

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl mb-8 leading-tight">
              Crafted with Passion, <br />
              <span className="text-gold italic">Baked with Love</span>
            </h2>
            <p className="text-gray-600 text-lg mb-6">
              At Bakersvilla Dhanbad, every cake tells a story. Founded by Nikita, our mission is to bring luxury and artistry to your celebrations.
            </p>
            <div className="space-y-4 mb-10">
              {[
                "100% Eggless & Freshly Baked",
                "Premium Ingredients Only",
                "Artistic Custom Designs",
                "Timely Delivery in Dhanbad"
              ].map(item => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold" />
                  <span className="font-medium text-ink">{item}</span>
                </div>
              ))}
            </div>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="inline-flex items-center gap-2 bg-ink text-white px-8 py-4 rounded-full font-bold hover:bg-gold transition-all"
            >
              Order Your Story <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="aspect-video rounded-[2.5rem] overflow-hidden bg-cream shadow-2xl relative">
              <img 
                src="https://i.ibb.co/0RngnDYr/image.png" 
                alt="Nikita baking artistry" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-20 h-20 bg-white text-gold rounded-full flex items-center justify-center shadow-2xl group-hover:bg-gold group-hover:text-white transition-colors"
                >
                  <Play className="w-8 h-8 fill-current ml-1" />
                </motion.button>
              </div>
              <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                <p className="text-white text-sm font-medium">
                  Suggestion: Embed a short video here showcasing Nikita's cake artistry or the behind-the-scenes baking process at Bakersvilla Dhanbad.
                </p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-gold/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold/5 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <main>
      <Hero />
      <Categories />
      <WhyChooseUs />
      <ProductGallery />
      <CraftedWithPassion />
      <Testimonials />
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl mb-8 leading-tight">
                Luxury Eggless Cakes in <span className="text-gold">Dhanbad</span>
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                Bakersvilla Dhanbad by Nikita is the premier destination for those seeking the <strong>best cake shop in Dhanbad</strong>. We specialize in 100% eggless, customized designer cakes that bring your imagination to life.
              </p>
              <p className="text-gray-600 text-lg mb-8">
                Whether it's a grand wedding or an intimate birthday, our cakes are crafted with premium ingredients and artistic precision.
              </p>
              <Link to="/local-seo-dhanbad" className="bg-gold text-white px-8 py-3 rounded-full font-bold hover:bg-gold/90 transition-all">
                Learn More About Us
              </Link>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://i.ibb.co/6cKYG6gp/image-3.png" alt="Premium custom cake in Dhanbad" className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
