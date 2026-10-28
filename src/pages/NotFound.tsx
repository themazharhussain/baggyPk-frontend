import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-24">
      <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-sage-500 mb-6">Error 404</span>
      <h1 className="text-6xl md:text-8xl font-serif italic mb-6">Lost in transit.</h1>
      <p className="text-earth-600 max-w-md mb-10">The page you are looking for has moved or never existed. Let's get you back on track.</p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link to="/" className="bg-earth-900 text-white px-8 py-4 rounded-full text-[11px] uppercase tracking-widest font-semibold">Back home</Link>
        <Link to="/shop" className="border border-earth-900 px-8 py-4 rounded-full text-[11px] uppercase tracking-widest font-semibold">Visit the shop</Link>
      </div>
    </section>
  );
}
