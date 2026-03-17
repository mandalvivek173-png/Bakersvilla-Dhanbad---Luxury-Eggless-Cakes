import { motion } from "motion/react";
import { MapPin, Phone, Clock, MessageCircle, Star } from "lucide-react";

export default function LocalPage() {
  return (
    <main className="pt-24">
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-serif mb-6">Best Cake Shop in Dhanbad for Eggless & Custom Cakes</h1>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Looking for the best cake shop in Dhanbad? <strong>Bakersvilla Dhanbad by Nikita</strong> is known for premium eggless cakes, customized birthday cakes, and designer wedding cakes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gold/10">
                <h2 className="text-3xl font-serif mb-6 text-gold">Why We Are Top-Rated in Dhanbad</h2>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    We specialize in creating fresh, high-quality cakes for every occasion — from birthdays to weddings. If you’re searching for <strong>“custom cakes in Dhanbad”</strong> or <strong>“birthday cake delivery in Dhanbad”</strong>, Bakersvilla is your trusted choice.
                  </p>
                  <p>
                    Our bakery in Bekarbandh, Dhanbad, is conveniently located near Grewal Apartment, making it easy for you to pick up your fresh treats. We are proud to be considered the <strong>best bakery in Dhanbad</strong> by our 500+ happy customers.
                  </p>
                  <p>
                    Every cake is 100% eggless and made with premium ingredients to ensure the highest quality and taste.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-gold/20 p-3 rounded-full">
                    <MapPin className="text-gold w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Address</h4>
                    <p className="text-gray-600 text-sm">Bakersvilla_dhanbad by Nikita, Grewal Apartment, Bekarbandh, Dhanbad, Jharkhand 828130</p>
                    <a 
                      href="https://www.google.com/maps/dir/?api=1&destination=Bakersvilla_dhanbad+by+Nikita+Grewal+Apartment+Bekarbandh+Dhanbad+Jharkhand+828130"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold text-xs font-bold hover:underline mt-1 inline-block"
                    >
                      Get Directions on Google Maps
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-gold/20 p-3 rounded-full">
                    <Phone className="text-gold w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Call Now</h4>
                    <a href="tel:09431315515" className="text-gold font-bold hover:underline">094313 15515</a>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-gold/20 p-3 rounded-full">
                    <Clock className="text-gold w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Hours</h4>
                    <p className="text-gray-600 text-sm">Open Daily: 10:00 AM - 8:00 PM</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-gold/20 p-3 rounded-full">
                    <Star className="text-gold w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Rating</h4>
                    <p className="text-gray-600 text-sm">4.8 Stars (540+ Reviews)</p>
                  </div>
                </div>
              </div>
              
              <a 
                href="https://wa.me/919431315515?text=Hi, I want to order a custom cake in Dhanbad"
                className="inline-flex items-center justify-center w-full bg-gold text-white py-4 rounded-xl font-bold text-lg hover:bg-gold/90 transition-all gap-2"
              >
                <MessageCircle className="w-6 h-6" />
                Order on WhatsApp
              </a>
            </div>

            <div className="h-[600px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white relative group">
              <iframe 
                src="https://maps.google.com/maps?q=Bakersvilla_dhanbad%20by%20Nikita,%20Grewal%20Apartment,%20Bekarbandh,%20Dhanbad,%20Jharkhand%20828130&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Bakersvilla Dhanbad Location"
              ></iframe>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Bakersvilla_dhanbad+by+Nikita+Grewal+Apartment+Bekarbandh+Dhanbad+Jharkhand+828130"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 z-10 cursor-pointer"
                aria-label="Open in Google Maps"
              ></a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
