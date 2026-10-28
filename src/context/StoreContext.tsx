import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

type CartLine = { id: string; quantity: number };

interface StoreValue {
  lines: (CartLine & { product: Product })[];
  count: number;
  subtotal: number;
  addToCart: (id: string, quantity?: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  toast: string | null;
  notify: (message: string) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => load('baggypk:cart', []));
  const [wishlist, setWishlist] = useState<string[]>(() => load('baggypk:wishlist', []));
  const [isCartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => localStorage.setItem('baggypk:cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('baggypk:wishlist', JSON.stringify(wishlist)), [wishlist]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const notify = useCallback((message: string) => setToast(message), []);

  const addToCart = useCallback((id: string, quantity = 1) => {
    setCart((prev) => {
      const found = prev.find((l) => l.id === id);
      return found
        ? prev.map((l) => (l.id === id ? { ...l, quantity: l.quantity + quantity } : l))
        : [...prev, { id, quantity }];
    });
    setCartOpen(true);
  }, []);

  const setQuantity = useCallback((id: string, quantity: number) => {
    setCart((prev) =>
      quantity <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, quantity } : l)),
    );
  }, []);

  const removeFromCart = useCallback((id: string) => setCart((prev) => prev.filter((l) => l.id !== id)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (id: string) => {
      const saved = wishlist.includes(id);
      const name = PRODUCTS.find((p) => p.id === id)?.name ?? 'Item';
      setWishlist(saved ? wishlist.filter((x) => x !== id) : [...wishlist, id]);
      setToast(saved ? `${name} removed from your wishlist` : `${name} saved to your wishlist`);
    },
    [wishlist],
  );

  const value = useMemo<StoreValue>(() => {
    const lines = cart
      .map((l) => ({ ...l, product: PRODUCTS.find((p) => p.id === l.id)! }))
      .filter((l) => l.product);
    return {
      lines,
      count: lines.reduce((n, l) => n + l.quantity, 0),
      subtotal: lines.reduce((n, l) => n + l.quantity * l.product.price, 0),
      addToCart,
      setQuantity,
      removeFromCart,
      clearCart,
      isCartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      wishlist,
      toggleWishlist,
      toast,
      notify,
    };
  }, [cart, wishlist, isCartOpen, toast, addToCart, setQuantity, removeFromCart, clearCart, toggleWishlist, notify]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}

export const formatPrice = (n: number) => `Rs. ${n.toLocaleString('en-PK')}`;
