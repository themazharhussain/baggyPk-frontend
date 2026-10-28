import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingBag, ChevronLeft, Star, Heart, Share2, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { cn } from '../lib/utils';
import { formatPrice, useStore } from '../context/StoreContext';
import NotFound from './NotFound';

export default function ProductDetails() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart, wishlist, toggleWishlist, notify } = useStore();

  useEffect(() => {
    setActiveImage(0);
    setQuantity(1);
  }, [id]);

  if (!product) return <NotFound />;
  const saved = wishlist.includes(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url });
      } else {
        await navigator.clipboard.writeText(url);
        notify('Link copied to clipboard');
      }
    } catch {
      /* user closed the share sheet */
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
      <Link to="/shop" className="inline-flex items-center gap-2 text-earth-500 hover:text-earth-900 transition-colors mb-12 group">
        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-medium uppercase tracking-widest">Back to Collection</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Image Gallery */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-[4/5] bg-white rounded-[3rem] overflow-hidden border border-earth-100 shadow-sm"
          >
            <img 
              src={product.images[activeImage]} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.length > 1 && product.images.map((img, idx) => (
              <button
                key={idx}
                aria-label={`Show image ${idx + 1}`}
                onClick={() => setActiveImage(idx)}
                className={cn(
                  "aspect-square rounded-2xl overflow-hidden border-2 transition-all",
                  activeImage === idx ? "border-sage-600 scale-95" : "border-transparent opacity-60 hover:opacity-100"
                )}
              >
                <img src={img} alt={`${product.name}, view ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col h-full">
          <div className="mb-8">
            <div className="flex justify-between items-start mb-4">
               <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-sage-600 mb-2">{product.category}</p>
                  <h1 className="text-4xl md:text-5xl font-serif font-bold text-earth-900">{product.name}</h1>
               </div>
               <div className="flex gap-2">
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    aria-pressed={saved}
                    aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                    className="p-3 bg-white rounded-full shadow-sm hover:bg-earth-100 transition-all text-earth-500 hover:text-earth-900"
                  >
                    <Heart className={cn('w-5 h-5', saved && 'fill-red-700 text-red-700')} />
                  </button>
                  <button onClick={share} aria-label="Share this product" className="p-3 bg-white rounded-full shadow-sm hover:bg-earth-100 transition-all text-earth-500 hover:text-earth-900">
                    <Share2 className="w-5 h-5" />
                  </button>
               </div>
            </div>
            
            <div className="flex items-center gap-4 mb-6">
               <div className="flex gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
               </div>
               <span className="text-xs text-earth-500 font-medium">4.9 · 24 reviews</span>
            </div>

            <p className="text-3xl font-serif text-earth-900 mb-8">{formatPrice(product.price)}</p>
            
            <p className="text-earth-700 leading-relaxed mb-10 font-sans">
              {product.description}
            </p>

            <div className="space-y-4 mb-12">
               {product.features.map((feature, i) => (
                 <div key={i} className="flex gap-3 items-center text-sm text-earth-600">
                   <div className="w-1.5 h-1.5 bg-sage-500 rounded-full" />
                   {feature}
                 </div>
               ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-12 pb-12 border-b border-earth-200">
               <div className="flex items-center justify-between bg-earth-50 rounded-2xl p-2 border border-earth-200">
                  <button
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-xl transition-all font-bold"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <button
                    aria-label="Increase quantity"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-xl transition-all font-bold"
                  >
                    +
                  </button>
               </div>
               <button
                  onClick={() => addToCart(product.id, quantity)}
                  className="flex-grow bg-earth-900 text-white h-16 rounded-2xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-earth-800 transition-all shadow-xl shadow-earth-200"
               >
                  <ShoppingBag className="w-5 h-5" />
                  Add to Bag · {formatPrice(product.price * quantity)}
               </button>
            </div>

            <div className="grid grid-cols-3 gap-4 md:gap-8">
               <div className="flex flex-col items-center text-center">
                  <Truck className="w-6 h-6 text-earth-400 mb-3" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-earth-400">Carbon Neutral Shipping</span>
               </div>
               <div className="flex flex-col items-center text-center">
                  <ShieldCheck className="w-6 h-6 text-earth-400 mb-3" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-earth-400">Lifetime Quality Guarantee</span>
               </div>
               <div className="flex flex-col items-center text-center">
                  <RotateCcw className="w-6 h-6 text-earth-400 mb-3" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-earth-400">Easy 30-Day Returns</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Information Tabs */}
      <div className="mt-24 pt-24 border-t border-earth-200">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-serif font-bold mb-12 text-center">Specifications & Craft</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-20">
            {Object.entries(product.specs).map(([key, val]) => (
              <div key={key} className="flex justify-between items-center py-4 border-b border-earth-200">
                <span className="text-xs font-bold uppercase tracking-widest text-earth-400">{key}</span>
                <span className="font-medium text-earth-900">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related */}
      <section className="mt-24 pt-24 border-t border-earth-200">
        <h3 className="text-3xl font-serif font-bold mb-10">You may also like</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-8 gap-y-10">
          {related.map((p) => (
            <Link key={p.id} to={`/shop/${p.id}`} className="group">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-earth-200 mb-4">
                <img src={p.images[0]} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-earth-500 font-bold mb-1">{p.category}</p>
              <div className="flex flex-col md:flex-row md:justify-between gap-1">
                <h4 className="font-serif text-lg font-bold leading-tight group-hover:text-sage-600 transition-colors">{p.name}</h4>
                <span className="font-serif text-lg whitespace-nowrap">{formatPrice(p.price)}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
