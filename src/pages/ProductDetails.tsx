import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingBag, ChevronLeft, Star, Heart, Share2, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { cn } from '../lib/utils';

export default function ProductDetails() {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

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
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={cn(
                  "aspect-square rounded-2xl overflow-hidden border-2 transition-all",
                  activeImage === idx ? "border-sage-600 scale-95" : "border-transparent opacity-60 hover:opacity-100"
                )}
              >
                <img src={img} alt={`${product.name} view ${idx}`} className="w-full h-full object-cover" />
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
                  <button className="p-3 bg-white rounded-full shadow-sm hover:bg-earth-100 transition-all text-earth-400 hover:text-earth-900">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="p-3 bg-white rounded-full shadow-sm hover:bg-earth-100 transition-all text-earth-400 hover:text-earth-900">
                    <Share2 className="w-5 h-5" />
                  </button>
               </div>
            </div>
            
            <div className="flex items-center gap-4 mb-6">
               <div className="flex gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
               </div>
               <span className="text-xs text-earth-500 font-medium">24 Reviews</span>
            </div>

            <p className="text-3xl font-serif text-earth-900 mb-8">Rs. {product.price.toLocaleString()}</p>
            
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

            <div className="flex items-center gap-6 mb-12 pb-12 border-b border-earth-200">
               <div className="flex items-center bg-earth-50 rounded-2xl p-2 border border-earth-200">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-xl transition-all font-bold"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-white rounded-xl transition-all font-bold"
                  >
                    +
                  </button>
               </div>
               <button className="flex-grow bg-earth-900 text-white h-16 rounded-2xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-earth-800 transition-all shadow-xl shadow-earth-200">
                  <ShoppingBag className="w-5 h-5" />
                  Add to Collection
               </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
    </div>
  );
}
