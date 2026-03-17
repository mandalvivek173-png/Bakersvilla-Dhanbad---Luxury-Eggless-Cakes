import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { MessageCircle, ChevronLeft, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import { DirectOrderModal } from "../components/DirectOrderModal";

const categoryData: Record<string, { title: string, seoTitle: string, desc: string, img: string, items: any[] }> = {
  "premium-collection-dhanbad": {
    title: "Premium Collection",
    seoTitle: "Premium Designer Cakes in Dhanbad | Signature Collection",
    desc: "Our most exclusive and premium cake designs. Handcrafted with luxury ingredients for your most special moments in Dhanbad.",
    img: "https://i.ibb.co/j9YNvQjp/image-5.png",
    items: [
      { name: "Classic Delight", price: "300", img: "https://i.ibb.co/0RngnDYr/image.png" },
      { name: "Velvet Dream", price: "449", img: "https://i.ibb.co/HTLB88nT/image-1.png" },
      { name: "Choco Bliss", price: "249", img: "https://i.ibb.co/5hm507Xj/image-2.png" },
      { name: "Golden Elegance", price: "499", img: "https://i.ibb.co/6cKYG6gp/image-3.png" },
      { name: "Berry Fusion", price: "499", img: "https://i.ibb.co/Jw9MndNV/image-4.png" },
      { name: "Premium Signature", price: "499", img: "https://i.ibb.co/j9YNvQjp/image-5.png" },
    ]
  },
  "birthday-cakes-dhanbad": {
    title: "Birthday Cakes",
    seoTitle: "Best Birthday Cakes in Dhanbad | Custom Designs",
    desc: "Make your birthday extra special with our custom-designed eggless cakes in Dhanbad. From photo cakes to theme cakes, we have it all.",
    img: "https://i.ibb.co/nMdH2yV1/image-6.png",
    items: [
      { name: "Premium Birthday Cake", price: "1200", img: "https://i.ibb.co/nMdH2yV1/image-6.png" },
      { name: "Classic Birthday Delight", price: "599", img: "https://i.ibb.co/Kcbb2fc7/image-7.png" },
      { name: "Special Celebration Cake", price: "699", img: "https://i.ibb.co/S7sFZGQF/image-8.png" },
      { name: "Luxury Birthday Design", price: "1199", img: "https://i.ibb.co/zTV7bXsc/image-9.png" },
      { name: "Sweet Birthday Treat", price: "499", img: "https://i.ibb.co/qYnsSyxN/image.png" },
    ]
  },
  "wedding-cakes-dhanbad": {
    title: "Wedding Cakes",
    seoTitle: "Premium Wedding Cakes in Dhanbad | Elegant Designs",
    desc: "Celebrate your union with our elegant and premium wedding cakes. Handcrafted to perfection for your special day in Dhanbad.",
    img: "https://i.ibb.co/VWHbPXGV/image.png",
    items: [
      { name: "Elegant Wedding Tier", price: "399", img: "https://i.ibb.co/VWHbPXGV/image.png" },
      { name: "Floral Wedding Design", price: "399", img: "https://i.ibb.co/sLyxGxy/image.png" },
      { name: "Grand Wedding Celebration", price: "799", img: "https://i.ibb.co/1tZPqS5s/image.png" },
      { name: "Luxury Wedding Masterpiece", price: "799", img: "https://i.ibb.co/vxp6md9p/image.png" },
      { name: "Premium Wedding Delight", price: "899", img: "https://i.ibb.co/PGDRr12b/image.png" },
      { name: "Classic Wedding Cake", price: "499", img: "https://i.ibb.co/gLcQXhW9/image.png" },
    ]
  },
  "kids-theme-cakes-dhanbad": {
    title: "Kids Theme Cakes",
    seoTitle: "Kids Birthday Cake Ideas Dhanbad | Cartoon & Animal Themes",
    desc: "Delight your little ones with our creative kids theme cakes. Best cartoon and animal theme cakes in Dhanbad.",
    img: "https://i.ibb.co/Jw9MndNV/image-4.png",
    items: [
      { name: "Animal Kingdom Theme Cake", price: "999", img: "https://i.ibb.co/Jw9MndNV/image-4.png" },
      { name: "Superhero Theme Cake", price: "1299", img: "https://images.unsplash.com/photo-1562440499-64c9a111f713?q=80&w=600&auto=format&fit=crop" },
    ]
  },
  "designer-cakes-dhanbad": {
    title: "Designer Cakes",
    seoTitle: "Designer Cake Shop in Dhanbad | Luxury Custom Cakes",
    desc: "Luxury cakes designed exactly how you imagine. The most premium designer cakes in Dhanbad for your special moments.",
    img: "https://i.ibb.co/0RngnDYr/image.png",
    items: [
      { name: "Gold Leaf Luxury Cake", price: "1499", img: "https://i.ibb.co/0RngnDYr/image.png" },
      { name: "Modern Abstract Designer Cake", price: "1999", img: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?q=80&w=600&auto=format&fit=crop" },
    ]
  },
  "desserts-dhanbad": {
    title: "Brownies & Desserts",
    seoTitle: "Best Brownies in Dhanbad | Fresh & Rich Desserts",
    desc: "Indulge in our fresh, rich, and delicious brownies and desserts. The perfect sweet treat in Dhanbad.",
    img: "https://i.ibb.co/KzWbGHsK/image.png",
    items: [
      { name: "Premium Brownie Pack", price: "299", img: "https://i.ibb.co/KzWbGHsK/image.png" },
      { name: "Luxury Dessert Box", price: "299", img: "https://i.ibb.co/9H8J6PNn/image.png" },
      { name: "Classic Sweet Treats", price: "299", img: "https://i.ibb.co/tTchPTkn/image.png" },
    ]
  }
};

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const { addToCart, setIsCartOpen } = useCart();
  const [directOrderProduct, setDirectOrderProduct] = useState<any>(null);
  const data = slug ? categoryData[slug] : null;

  if (!data) {
    return (
      <div className="pt-32 text-center">
        <h1 className="text-2xl">Category not found</h1>
        <Link to="/" className="text-gold underline">Go back home</Link>
      </div>
    );
  }

  return (
    <main className="pt-24">
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={data.img} alt={data.seoTitle} className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="eager" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors">
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to Home
          </Link>
          <h1 className="text-4xl md:text-6xl font-serif mb-4">{data.title}</h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">{data.desc}</p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {data.items.map((item) => (
              <motion.div 
                key={item.name}
                whileHover={{ y: -5 }}
                className="group"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl mb-4">
                  <img src={item.img} alt={`${item.name} in Dhanbad`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" loading="lazy" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gold">
                    ₹{item.price}+
                  </div>
                </div>
                <h3 className="text-xl font-serif mb-1">{item.name}</h3>
                <p className="text-gray-500 text-sm mb-4">Starting from ₹{item.price}</p>
                <div className="flex flex-col gap-2">
                  <button 
                    onClick={() => {
                      addToCart({ name: item.name, price: parseInt(item.price), img: item.img });
                      setIsCartOpen(true);
                    }}
                    className="w-full bg-ink text-white py-3 rounded-xl font-bold hover:bg-ink/90 transition-all flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <button 
                    onClick={() => setDirectOrderProduct({ ...item, price: parseInt(item.price) })}
                    className="w-full text-center border border-gold text-gold py-3 rounded-xl font-bold hover:bg-gold hover:text-white transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Order on WhatsApp
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <DirectOrderModal 
          isOpen={!!directOrderProduct}
          onClose={() => setDirectOrderProduct(null)}
          product={directOrderProduct}
        />
      </section>
    </main>
  );
}
