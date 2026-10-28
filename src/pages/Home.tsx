import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Leaf, ShieldCheck, Globe, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS, TESTIMONIALS } from '../constants';
import { formatPrice } from '../context/StoreContext';

const CATEGORIES = [
  { name: 'Tote Bags', image: '/images/products/heritage-tote-alt.svg', blurb: 'Everyday canvas, built to last a decade.' },
  { name: 'Canvas Bags', image: '/images/products/desert-bloom-alt.svg', blurb: 'Hand-embroidered pieces inspired by Sindh.' },
  { name: 'Jute Bags', image: '/images/products/jute-carryall-alt.svg', blurb: 'Golden fibre, bamboo handles, zero plastic.' },
  { name: 'Eco Packaging', image: '/images/products/eco-packaging-alt.svg', blurb: 'Compostable mailers and kraft gift sets.' },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-earth-100 border-b border-earth-900/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center py-16 lg:py-20 lg:min-h-[calc(100vh-5rem)]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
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
            <div className="flex flex-wrap gap-4 md:gap-6">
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

            <div className="hidden md:flex gap-12 mt-16 opacity-50">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest font-bold">Capacity</span>
                <span className="font-serif italic text-xl">12M Units / Yr</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest font-bold">Reach</span>
                <span className="font-serif italic text-xl">14 Countries</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest font-bold">Studios</span>
                <span className="font-serif italic text-xl">Lahore • Dubai • London</span>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="aspect-[4/5] max-h-[62vh] w-full bg-[#E6DCCC] rounded-[48px] overflow-hidden relative shadow-2xl group"
            >
              <Link to="/shop/1" aria-label="View The Heritage Tote" className="absolute inset-0">
                <img
                  src="/images/products/heritage-tote.svg"
                  alt="The Heritage Tote in natural canvas with leather handles"
                  className="absolute inset-0 w-full h-full object-cover scale-[0.82] -translate-y-[9%] group-hover:scale-[0.86] transition-transform duration-[2s]"
                />
                <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between bg-white/60 backdrop-blur-md rounded-3xl px-6 py-4">
                  <div>
                    <span className="block text-earth-900 font-serif italic text-2xl">The Signature Tote</span>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-earth-900/50">Organic Canvas & Leather</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-earth-900 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>

            <div className="grid grid-cols-2 gap-4 md:gap-6">
              <div className="p-6 md:p-8 bg-white/60 rounded-[2rem] border border-white/60">
                <h3 className="font-serif italic text-xl mb-2 text-earth-900">B2B Solutions</h3>
                <p className="text-[10px] leading-relaxed text-earth-900/60 uppercase tracking-widest font-bold">Corporate branding for international retail chains.</p>
              </div>
              <div className="p-6 md:p-8 bg-sage-500 text-white rounded-[2rem] shadow-xl shadow-sage-500/20">
                <h3 className="font-serif italic text-xl mb-2">Impact First</h3>
                <p className="text-[10px] leading-relaxed text-white/80 uppercase tracking-widest font-bold">100% biodegradable. Zero single-use plastic.</p>
              </div>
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

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-8">
          {PRODUCTS.map((product, idx) => (
            <Link
              key={product.id}
              to={`/shop/${product.id}`}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-earth-200 rounded-2xl mb-4 md:mb-6">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                {product.isNew && (
                  <span className="absolute top-4 left-4 bg-white text-earth-900 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm">
                    New Arrival
                  </span>
                )}
                <div className="absolute inset-0 bg-earth-900/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-1">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-earth-500 mb-1 font-bold">{product.category}</p>
                  <h3 className="text-lg font-serif font-bold leading-tight group-hover:text-sage-600 transition-colors">{product.name}</h3>
                </div>
                <p className="text-lg font-serif text-earth-900 whitespace-nowrap">{formatPrice(product.price)}</p>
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
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="relative h-[320px] md:h-[400px] rounded-3xl overflow-hidden group"
              >
                <img
                  src={cat.image}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-earth-900/90 via-earth-900/20 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 md:bottom-10 md:left-10">
                  <h3 className="text-3xl font-serif font-bold mb-2">{cat.name}</h3>
                  <p className="text-sm text-earth-200 mb-4">{cat.blurb}</p>
                  <div className="flex items-center gap-2 text-sage-200 font-bold uppercase tracking-widest text-xs group-hover:translate-x-2 transition-transform">
                    Explore Now <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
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
                  <span aria-hidden="true" className="w-12 h-12 rounded-full bg-sage-500 text-white font-serif text-lg flex items-center justify-center">
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </span>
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
