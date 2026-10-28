import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronDown, Heart, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { cn } from '../lib/utils';
import { formatPrice, useStore } from '../context/StoreContext';

const CATEGORIES = ['All', 'Tote Bags', 'Canvas Bags', 'Jute Bags', 'Eco Packaging', 'Corporate Bags'];
const SORTS = {
  featured: 'Featured',
  newest: 'Newest',
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
} as const;
type SortKey = keyof typeof SORTS;

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const { addToCart, wishlist, toggleWishlist } = useStore();

  const selectedCategory = CATEGORIES.includes(params.get('category') ?? '') ? params.get('category')! : 'All';
  const sortBy: SortKey = (params.get('sort') as SortKey) in SORTS ? (params.get('sort') as SortKey) : 'featured';

  const update = (key: string, value: string, fallback: string) => {
    const next = new URLSearchParams(params);
    if (value === fallback) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const products = PRODUCTS.filter((p) => selectedCategory === 'All' || p.category === selectedCategory).sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'newest':
        return Number(!!b.isNew) - Number(!!a.isNew);
      default:
        return Number(!!b.isPopular) - Number(!!a.isPopular);
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
        <div>
          <h1 className="text-5xl md:text-7xl font-serif font-light mb-4">Shop</h1>
          <p className="text-earth-600 font-sans tracking-wide">Discover our collection of sustainable essentials.</p>
        </div>

        <label className="relative w-full md:w-64">
          <span className="sr-only">Sort products</span>
          <select
            value={sortBy}
            onChange={(e) => update('sort', e.target.value, 'featured')}
            className="w-full appearance-none px-5 py-4 pr-12 bg-white border border-earth-900/10 rounded-full text-[11px] font-bold uppercase tracking-widest hover:border-earth-900 focus:border-earth-900 outline-none transition-all cursor-pointer"
          >
            {Object.entries(SORTS).map(([key, label]) => (
              <option key={key} value={key}>
                Sort: {label}
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </label>
      </div>

      <div className="flex gap-2 mb-14 overflow-x-auto pb-2 -mx-6 px-6 md:mx-0 md:px-0 md:flex-wrap" role="tablist" aria-label="Filter by category">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={selectedCategory === cat}
            onClick={() => update('category', cat, 'All')}
            className={cn(
              'px-6 md:px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-all border whitespace-nowrap',
              selectedCategory === cat
                ? 'bg-sage-500 text-white border-sage-500 shadow-lg shadow-sage-500/20'
                : 'bg-white text-earth-900 border-earth-900/10 hover:border-earth-900',
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="text-xs uppercase tracking-widest text-earth-500 font-bold mb-8">
        {products.length} {products.length === 1 ? 'product' : 'products'}
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 md:gap-x-10 gap-y-12">
        {products.map((product) => {
          const saved = wishlist.includes(product.id);
          return (
            <div key={product.id} className="group">
              <div className="relative aspect-[3/4] overflow-hidden bg-earth-200 rounded-[1.5rem] md:rounded-[2.5rem] mb-5 border border-earth-900/5 shadow-sm">
                <Link to={`/shop/${product.id}`} className="absolute inset-0" tabIndex={-1} aria-hidden="true">
                  <img
                    src={product.images[0]}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </Link>
                {product.isNew && (
                  <span className="absolute top-4 left-4 bg-white text-earth-900 text-[9px] md:text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm pointer-events-none">
                    New
                  </span>
                )}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  aria-pressed={saved}
                  aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                  className="absolute top-3 right-3 md:top-5 md:right-5 p-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg hover:scale-110 transition-all"
                >
                  <Heart className={cn('w-4 h-4', saved ? 'fill-red-700 text-red-700' : 'text-earth-900')} />
                </button>
                <button
                  onClick={() => addToCart(product.id)}
                  aria-label={`Add ${product.name} to bag`}
                  className="absolute bottom-3 right-3 p-3 bg-earth-900 text-white rounded-full shadow-xl md:hidden"
                >
                  <ShoppingBag className="w-4 h-4" />
                </button>
                <button
                  onClick={() => addToCart(product.id)}
                  className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 w-[80%] items-center justify-center gap-2 bg-earth-900 text-white py-4 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-2xl opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0 transition-all duration-300"
                >
                  <ShoppingBag className="w-3.5 h-3.5" /> Add to bag
                </button>
              </div>
              <Link to={`/shop/${product.id}`} className="block space-y-1 px-1">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-1">
                  <h3 className="font-serif text-lg md:text-xl font-bold group-hover:text-sage-600 transition-colors leading-tight">{product.name}</h3>
                  <p className="font-serif font-medium text-lg whitespace-nowrap">{formatPrice(product.price)}</p>
                </div>
                <p className="text-[10px] text-earth-900/40 font-bold uppercase tracking-widest">{product.category}</p>
              </Link>
            </div>
          );
        })}
      </div>

      {products.length === 0 && (
        <div className="py-24 text-center">
          <p className="text-xl font-serif text-earth-500">No products found in this category.</p>
        </div>
      )}
    </div>
  );
}
