import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Filter, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { cn } from '../lib/utils';

const CATEGORIES = ['All', 'Tote Bags', 'Canvas Bags', 'Jute Bags', 'Eco Packaging', 'Corporate Bags'];

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Featured');

  const filteredProducts = PRODUCTS.filter(p => 
    selectedCategory === 'All' || p.category === selectedCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
        <div>
          <h1 className="text-5xl md:text-7xl font-serif font-light mb-4">Shop</h1>
          <p className="text-earth-600 font-sans tracking-wide">
            Discover our collection of sustainable essentials.
          </p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative group w-full md:w-48">
            <button className="flex items-center justify-between w-full px-5 py-4 bg-white border border-earth-900/10 rounded-full text-[11px] font-bold uppercase tracking-widest hover:border-earth-900 transition-all">
              Sort: {sortBy}
              <ChevronDown className="w-4 h-4 ml-2" />
            </button>
          </div>
          <button className="flex items-center gap-2 px-6 py-4 bg-earth-900 text-white rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-earth-800 transition-all whitespace-nowrap shadow-xl shadow-earth-900/10">
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-16">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-all border",
              selectedCategory === cat 
                ? "bg-sage-500 text-white border-sage-500 shadow-lg shadow-sage-500/20" 
                : "bg-white text-earth-900 border-earth-900/10 hover:border-earth-900"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-12 gap-y-16">
        {filteredProducts.map((product, idx) => (
          <Link
            key={product.id}
            to={`/shop/${product.id}`}
            className="group"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-earth-200 rounded-[3rem] mb-6 border border-earth-900/5 shadow-sm">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 right-6 flex flex-col gap-2">
                <button className="p-4 bg-white/90 backdrop-blur-md rounded-full shadow-xl hover:bg-sage-500 hover:text-white transition-all transform hover:scale-110">
                  <Filter className="w-4 h-4" />
                </button>
              </div>
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[80%] translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <button className="w-full bg-earth-900 text-white py-5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-2xl">
                  Quick View
                </button>
              </div>
            </div>
            
            <div className="space-y-2 px-2">
              <div className="flex justify-between items-start">
                <h3 className="font-serif text-xl font-bold group-hover:text-sage-600 transition-colors leading-tight">{product.name}</h3>
                <p className="font-serif font-medium text-lg">Rs. {product.price.toLocaleString()}</p>
              </div>
              <p className="text-[10px] text-earth-900/40 font-bold uppercase tracking-widest">{product.category}</p>
            </div>
          </Link>
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
        <div className="py-24 text-center">
          <p className="text-xl font-serif text-earth-500">No products found in this category.</p>
        </div>
      )}
    </div>
  );
}
