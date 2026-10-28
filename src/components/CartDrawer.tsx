import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatPrice, useStore } from '../context/StoreContext';

const FREE_SHIPPING_FROM = 10000;

export default function CartDrawer() {
  const { lines, subtotal, isCartOpen, closeCart, setQuantity, removeFromCart, clearCart } = useStore();
  const [ordered, setOrdered] = useState(false);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeCart();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isCartOpen, closeCart]);

  useEffect(() => {
    if (!isCartOpen) setOrdered(false);
  }, [isCartOpen]);

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : 350;

  const checkout = () => {
    setOrdered(true);
    clearCart();
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[60] bg-earth-900/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            className="fixed right-0 top-0 bottom-0 z-[70] w-full max-w-md bg-earth-50 shadow-2xl flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-earth-200">
              <h2 className="font-serif text-2xl">Your Bag</h2>
              <button onClick={closeCart} aria-label="Close bag" className="p-2 rounded-full hover:bg-earth-200 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {ordered ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center px-10">
                <CheckCircle2 className="w-14 h-14 text-sage-500 mb-6" />
                <h3 className="font-serif text-3xl mb-3">Thank you!</h3>
                <p className="text-earth-600 text-sm leading-relaxed mb-8">
                  This is a demo store, so no payment was taken. In a live store you would now get an order confirmation by email.
                </p>
                <button onClick={closeCart} className="bg-earth-900 text-white px-8 py-4 rounded-full text-[11px] uppercase tracking-widest font-semibold">
                  Continue shopping
                </button>
              </div>
            ) : lines.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center px-10">
                <ShoppingBag className="w-12 h-12 text-earth-300 mb-6" />
                <h3 className="font-serif text-2xl mb-2">Your bag is empty</h3>
                <p className="text-earth-600 text-sm mb-8">Browse the collection and add something you love.</p>
                <Link to="/shop" onClick={closeCart} className="bg-earth-900 text-white px-8 py-4 rounded-full text-[11px] uppercase tracking-widest font-semibold">
                  Shop the collection
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 overflow-y-auto divide-y divide-earth-200 px-6">
                  {lines.map(({ id, quantity, product }) => (
                    <li key={id} className="flex gap-4 py-5">
                      <Link to={`/shop/${id}`} onClick={closeCart} className="w-20 h-24 rounded-xl overflow-hidden bg-earth-200 flex-shrink-0">
                        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-widest text-earth-500 font-bold">{product.category}</p>
                            <p className="font-serif text-lg leading-tight">{product.name}</p>
                          </div>
                          <button onClick={() => removeFromCart(id)} aria-label={`Remove ${product.name}`} className="p-1.5 h-fit text-earth-400 hover:text-red-700 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-earth-300 rounded-full">
                            <button onClick={() => setQuantity(id, quantity - 1)} aria-label="Decrease quantity" className="w-8 h-8 flex items-center justify-center">
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-6 text-center text-sm font-semibold" aria-live="polite">{quantity}</span>
                            <button onClick={() => setQuantity(id, quantity + 1)} aria-label="Increase quantity" className="w-8 h-8 flex items-center justify-center">
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="font-serif text-lg">{formatPrice(product.price * quantity)}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-earth-200 px-6 py-6 space-y-3 bg-white">
                  <div className="flex justify-between text-sm text-earth-600">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-earth-600">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-sage-600">Add {formatPrice(FREE_SHIPPING_FROM - subtotal)} more for free shipping.</p>
                  )}
                  <div className="flex justify-between font-serif text-2xl pt-2">
                    <span>Total</span>
                    <span>{formatPrice(subtotal + shipping)}</span>
                  </div>
                  <button onClick={checkout} className="w-full bg-earth-900 text-white py-4 rounded-full text-[11px] uppercase tracking-widest font-semibold hover:bg-earth-800 transition-colors">
                    Checkout
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
