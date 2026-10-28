import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NAVIGATION } from '../constants';
import { cn } from '../lib/utils';
import { useStore } from '../context/StoreContext';
import CartDrawer from './CartDrawer';
import Toast from './Toast';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { count, openCart } = useStore();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // New page: start at the top and close the mobile menu.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
  }, [isMenuOpen]);

  const isActive = (href: string) => location.pathname === href || location.pathname.startsWith(href + '/');

  return (
    <div className="min-h-screen flex flex-col bg-earth-100 text-earth-900">
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-5',
          isScrolled || isMenuOpen ? 'bg-earth-100/[0.97] backdrop-blur-md shadow-[0_8px_24px_-16px_rgba(59,50,40,0.25)]' : 'bg-transparent',
        )}
      >
        <nav className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between relative">
          <div className="hidden lg:flex items-center gap-8">
            {NAVIGATION.slice(0, 4).map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  'text-[11px] font-semibold uppercase tracking-[0.2em] transition-opacity hover:opacity-50',
                  isActive(item.href) ? 'text-earth-900' : 'text-earth-900/60',
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <button
            className="p-2 -ml-2 lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <Link to="/" className="absolute left-1/2 -translate-x-1/2" aria-label="BaggyPK home">
            <span className="text-3xl font-serif italic font-bold tracking-tighter text-earth-900">BaggyPK</span>
          </Link>

          <div className="flex items-center gap-8">
            <Link
              to="/about"
              className={cn(
                'hidden lg:block text-[11px] font-semibold uppercase tracking-[0.2em] hover:opacity-50',
                isActive('/about') ? 'text-earth-900' : 'text-earth-900/60',
              )}
            >
              Our Story
            </Link>
            <button
              onClick={openCart}
              className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-earth-900/80 hover:opacity-60"
              aria-label={`Open bag, ${count} item${count === 1 ? '' : 's'}`}
            >
              <span className="relative">
                <ShoppingBag className="w-5 h-5 lg:hidden" />
                {count > 0 && (
                  <span className="lg:hidden absolute -top-1.5 -right-2 bg-sage-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                    {count}
                  </span>
                )}
              </span>
              <span className="hidden lg:inline">Cart ({count})</span>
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
              <Link key={item.name} to={item.href} className="text-3xl font-serif py-4 hover:text-sage-600 transition-colors">
                {item.name}
              </Link>
            ))}
            <Link to="/contact" className="text-3xl font-serif py-4 hover:text-sage-600 transition-colors">
              Contact
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow pt-20">{children}</main>

      <footer className="bg-earth-900 text-earth-100 py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Leaf className="w-6 h-6 text-sage-400" />
              <span className="text-2xl font-serif font-bold tracking-tight">BaggyPK</span>
            </div>
            <p className="text-earth-300 max-w-sm mb-8 leading-relaxed">
              Premium sustainable packaging solutions crafted in Pakistan, designed for the world. Redefining heritage through conscious craftsmanship.
            </p>
            <div className="flex gap-4 text-sm">
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="hover:text-sage-400 transition-colors">Instagram</a>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="hover:text-sage-400 transition-colors">LinkedIn</a>
              <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="hover:text-sage-400 transition-colors">Facebook</a>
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
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Support</h4>
            <ul className="space-y-4 text-earth-300 text-sm">
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/shipping" className="hover:text-white transition-colors">Shipping Policy</Link></li>
              <li><Link to="/refunds" className="hover:text-white transition-colors">Refunds</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16">
          <div className="pt-8 border-t border-earth-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-earth-400">
          <p>© {new Date().getFullYear()} BaggyPK Global. All rights reserved.</p>
          <p>Handcrafted in Lahore, Pakistan.</p>
          </div>
        </div>
      </footer>

      <CartDrawer />
      <Toast />
    </div>
  );
}
