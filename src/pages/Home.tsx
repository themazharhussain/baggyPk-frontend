import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Leaf, ShieldCheck, Globe, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS, TESTIMONIALS } from '../constants';
import { cn } from '../lib/utils';

const CATEGORIES = [
  { name: 'Tote Bags', image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800' },
  { name: 'Canvas Bags', image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=800' },
  { name: 'Jute Bags', image: 'https://images.unsplash.com/photo-1614179662397-224424beaf1e?auto=format&fit=crop&q=80&w=800' },
  { name: 'Eco Packaging', image: 'https://images.unsplash.com/photo-1605613304394-84117ad0b6b2?auto=format&fit=crop&q=80&w=800' },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen grid grid-cols-12 gap-0 overflow-hidden bg-earth-100 border-b border-earth-900/10">
        <div className="col-span-12 lg:col-span-7 flex flex-col justify-center px-6 md:px-20 relative border-r border-earth-900/10 py-32 lg:py-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="z-10"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-sage-500 mb-6 block">
              Eco-Packaging Reimagined
            </span>
            <h1 className="text-7xl md:text-[110px] leading-[0.85] font-serif italic mb-10 tracking-tight text-earth-900">
              Refined<br />Carry.
            </h1>
            <p className="max-w-md text-lg text-earth-900/70 leading-relaxed mb-12 font-sans">
              Sustainable shopping bags and luxury packaging designed in Pakistan, distributed across the UAE and global markets. Where heritage meets modern utility.
            </p>
            <div className="flex flex-wrap gap-6">
              <Link
                to="/shop"
                className="bg-earth-900 text-white px-10 py-5 text-[12px] uppercase tracking-widest font-semibold rounded-full hover:bg-earth-800 transition-all shadow-xl shadow-earth-900/20"
              >
                Explore Shop
              </Link>
              <Link
                to="/wholesale"
                className="border border-earth-900 px-10 py-5 text-[12px] uppercase tracking-widest font-semibold rounded-full hover:bg-earth-900 hover:text-white transition-all"
              >
                Wholesale Inquiry
              </Link>
            </div>
          </motion.div>

          <div className="absolute bottom-10 left-6 md:left-20 flex space-x-12 opacity-40 hidden md:flex">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest font-bold">Capacity</span>
              <span className="font-serif italic text-xl">12M Units / Yr</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest font-bold">Reach</span>
              <span className="font-serif italic text-xl">14 Countries</span>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 bg-earth-200 flex flex-col relative overflow-hidden">
          <div className="flex-1 flex flex-col justify-center p-8 md:p-12 relative z-10">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="aspect-[3/4] bg-earth-300 rounded-[60px] mb-8 overflow-hidden relative shadow-2xl group"
            >
              <img
                src="https://images.unsplash.com/photo-1597484662317-9bd773efdf58?auto=format&fit=crop&q=80&w=1200"
                alt="Signature Carry"
                className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-70 group-hover:scale-105 transition-transform duration-[2s]"
              />
              <div className="absolute inset-0 flex items-center justify-center p-12">
                <div className="w-full h-full border border-earth-900/5 rounded-[40px] flex items-center justify-center backdrop-blur-[2px]">
                  <div className="text-center">
                    <span className="block text-sage-600 font-serif italic text-3xl mb-2">The Signature Tote</span>
                    <span className="text-[10px] uppercase tracking-widest font-bold opacity-40 text-earth-900">Organic Canvas & Jute</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="p-8 bg-white/50 backdrop-blur-md rounded-[2.5rem] border border-white/50">
                <h3 className="font-serif italic text-xl mb-2 text-earth-900">B2B Solutions</h3>
                <p className="text-[10px] leading-relaxed text-earth-900/60 uppercase tracking-widest font-bold">Corporate branding for international luxury retail chains.</p>
              </div>
              <div className="p-8 bg-sage-500 text-white rounded-[2.5rem] shadow-xl shadow-sage-500/20">
                <h3 className="font-serif italic text-xl mb-2">Impact First</h3>
                <p className="text-[10px] leading-relaxed text-white/80 uppercase tracking-widest font-bold">100% Biodegradable. Zero single-use plastic waste.</p>
              </div>
            </div>
          </div>

          <div className="h-24 border-t border-earth-900/10 flex items-center px-12 justify-between bg-white/30 backdrop-blur-sm">
            <span className="text-[10px] uppercase tracking-widest font-bold text-earth-900/40 italic">Lahore • Dubai • London</span>
            <div className="flex space-x-4">
              <div className="w-2 h-2 rounded-full bg-earth-900/10"></div>
              <div className="w-2 h-2 rounded-full bg-earth-900/10"></div>
              <div className="w-2 h-2 rounded-full bg-earth-900"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Values Section */}
      <section className="py-20 bg-white border-y border-earth-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mb-6 text-sage-600">
              <Leaf className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-serif font-bold mb-3">100% Sustainable</h3>
            <p className="text-earth-600 font-sans text-sm leading-relaxed text-center">
              Every material we use is biodegradable or recycled, ensuring zero waste from our studio.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-earth-100 rounded-full flex items-center justify-center mb-6 text-earth-600">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-serif font-bold mb-3">Artisan Craft</h3>
            <p className="text-earth-600 font-sans text-sm leading-relaxed text-center">
              Supporting local heritage through fair wages and handcrafted precision in every stitch.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mb-6 text-sage-600">
              <Globe className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-serif font-bold mb-3">Global Delivery</h3>
            <p className="text-earth-600 font-sans text-sm leading-relaxed text-center">
              Fast, carbon-neutral shipping to Pakistan, UAE, Europe, and North America.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">The Capsule Collection</h2>
            <p className="text-earth-700 leading-relaxed font-sans">
              Our most-loved pieces, thoughtfully designed to be the last bags you'll ever need. Modern silhouettes meet traditional textiles.
            </p>
          </div>
          <Link to="/shop" className="text-sage-600 font-bold uppercase tracking-widest text-sm border-b-2 border-sage-600 pb-1 hover:text-sage-700 transition-colors">
            View All Series
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product, idx) => (
            <Link
              key={product.id}
              to={`/shop/${product.id}`}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-earth-200 rounded-2xl mb-6">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                {product.isNew && (
                  <span className="absolute top-4 left-4 bg-white text-earth-900 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm">
                    New Arrival
                  </span>
                )}
                <div className="absolute inset-0 bg-earth-900/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-earth-500 mb-1 font-bold">{product.category}</p>
                  <h3 className="text-lg font-serif font-bold group-hover:text-sage-600 transition-colors">{product.name}</h3>
                </div>
                <p className="text-lg font-serif text-earth-900">Rs. {product.price.toLocaleString()}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Category Grid */}
      <section className="bg-earth-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-16 text-center">Browse by Purpose</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CATEGORIES.map((cat, idx) => (
              <div key={cat.name} className={cn("relative h-[400px] rounded-3xl overflow-hidden group cursor-pointer", idx % 3 === 0 ? "md:col-span-1" : "md:col-span-1")}>
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-earth-900 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-10 left-10">
                  <h3 className="text-3xl font-serif font-bold mb-4">{cat.name}</h3>
                  <div className="flex items-center gap-2 text-sage-400 font-bold uppercase tracking-widest text-xs group-hover:translate-x-2 transition-transform">
                    Explore Now <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B2B / Wholesale Teaser */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <div className="bg-sage-600 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-tight">Elevate your brand packaging.</h2>
              <p className="text-xl text-sage-100 mb-10 leading-relaxed max-w-lg">
                We partner with international retailers to create bespoke corporate bags and eco-friendly packaging solutions. Fully customizable and high-volume ready.
              </p>
              <Link to="/wholesale" className="inline-block bg-white text-sage-900 px-10 py-5 rounded-full font-bold hover:shadow-2xl transition-all hover:scale-105">
                Corporate Inquiries
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="aspect-square bg-white/10 backdrop-blur-md rounded-3xl p-8 flex flex-col justify-center items-center text-center">
                <span className="text-4xl font-serif font-bold text-white mb-2">50k+</span>
                <span className="text-xs uppercase tracking-widest text-sage-200">Bags Shipped</span>
              </div>
              <div className="aspect-square bg-white/10 backdrop-blur-md rounded-3xl p-8 flex flex-col justify-center items-center text-center">
                <span className="text-4xl font-serif font-bold text-white mb-2">12</span>
                <span className="text-xs uppercase tracking-widest text-sage-200">Countries Served</span>
              </div>
              <div className="aspect-square bg-white/10 backdrop-blur-md rounded-3xl p-8 flex flex-col justify-center items-center text-center">
                <span className="text-4xl font-serif font-bold text-white mb-2">100%</span>
                <span className="text-xs uppercase tracking-widest text-sage-200">Carbon Neutral</span>
              </div>
              <div className="aspect-square bg-white/10 backdrop-blur-md rounded-3xl p-8 flex flex-col justify-center items-center text-center">
                <span className="text-4xl font-serif font-bold text-white mb-2">24/7</span>
                <span className="text-xs uppercase tracking-widest text-sage-200">Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="text-4xl font-serif font-bold mb-16 text-center text-earth-900">Trusted by Global Visionaries</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-earth-50 p-12 rounded-3xl border border-earth-100 flex flex-col gap-8 shadow-sm">
                <div className="flex gap-1 text-sage-600">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-xl font-serif leading-relaxed text-earth-800">"{t.content}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-earth-900">{t.name}</h4>
                    <p className="text-xs text-earth-500 uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
