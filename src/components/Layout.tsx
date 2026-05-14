import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Search, User, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NAVIGATION } from '../constants';
import { cn } from '../lib/utils';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-earth-100 text-earth-900">
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-10 py-6",
          isScrolled ? "bg-earth-100/90 backdrop-blur-md border-b border-earth-900/10" : "bg-transparent"
        )}
      >
        <nav className="max-w-[1400px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-12">
            <div className="hidden md:flex items-center gap-8">
              {NAVIGATION.slice(0, 4).map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "text-[11px] font-semibold uppercase tracking-[0.2em] transition-opacity hover:opacity-50",
                    location.pathname === item.href ? "text-earth-900" : "text-earth-900/60"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <Link to="/" className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 group">
            <span className="text-3xl font-serif italic font-bold tracking-tighter text-earth-900">BaggyPK</span>
          </Link>

          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-8">
               <Link to="/about" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-earth-900/60 hover:opacity-50">Our Story</Link>
               <button className="text-[11px] font-semibold uppercase tracking-[0.2em] text-earth-900/60 hover:opacity-50">Cart (0)</button>
            </div>
            <button
              className="p-2 md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-earth-100 flex flex-col items-center justify-center pt-20"
          >
            {NAVIGATION.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-3xl font-serif py-4 hover:text-sage-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow pt-20">
        {children}
      </main>

      <footer className="bg-earth-900 text-earth-100 px-6 py-16 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Leaf className="w-6 h-6 text-sage-400" />
              <span className="text-2xl font-serif font-bold tracking-tight">BaggyPK</span>
            </div>
            <p className="text-earth-300 max-w-sm mb-8 leading-relaxed">
              Premium sustainable packaging solutions crafted in Pakistan, designed for the world. Redefining heritage through conscious craftsmanship.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-sage-400 transition-colors">Instagram</a>
              <a href="#" className="hover:text-sage-400 transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-sage-400 transition-colors">Facebook</a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Explore</h4>
            <ul className="space-y-4 text-earth-300 text-sm">
              <li><Link to="/shop" className="hover:text-white transition-colors">Shop All</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Journal</Link></li>
              <li><Link to="/wholesale" className="hover:text-white transition-colors">Corporate Bags</Link></li>
              <li><Link to="/sustainability" className="hover:text-white transition-colors">Sustainability</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white/50">Support</h4>
            <ul className="space-y-4 text-earth-300 text-sm">
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/shipping" className="hover:text-white transition-colors">Shipping Policy</Link></li>
              <li><Link to="/refunds" className="hover:text-white transition-colors">Refunds</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-earth-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-earth-400">
          <p>© 2024 BaggyPK Global. All rights reserved.</p>
          <p>Handcrafted in Lahore, Pakistan.</p>
        </div>
      </footer>
    </div>
  );
}
