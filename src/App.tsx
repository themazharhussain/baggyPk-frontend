/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Wholesale from './pages/Wholesale';
import Sustainability from './pages/Sustainability';
import About from './pages/About';
import Contact from './pages/Contact';
import ProductDetails from './pages/ProductDetails';
import ShippingPolicy from './pages/ShippingPolicy';
import Refunds from './pages/Refunds';
import FAQ from './pages/FAQ';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import NotFound from './pages/NotFound';
import { StoreProvider } from './context/StoreContext';

// Premium Admin Dashboard Placeholder
const Admin = () => (
  <div className="bg-earth-100 min-h-screen py-24 px-6 md:px-12 flex flex-col items-center justify-center text-center">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-16 rounded-[4rem] shadow-2xl border border-earth-200 max-w-2xl w-full"
    >
      <div className="w-20 h-20 bg-sage-100 text-sage-600 rounded-3xl flex items-center justify-center mx-auto mb-8">
        <ShieldCheck className="w-10 h-10" />
      </div>
      <h2 className="text-4xl font-serif font-bold mb-6 text-earth-900">Partner Portal</h2>
      <p className="text-lg text-earth-600 mb-12 font-sans leading-relaxed">
        Our enterprise dashboard is currently being synchronized with our global fulfillment centers. Secure order tracking and inventory management will be active shortly.
      </p>
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center p-4 bg-earth-50 rounded-2xl border border-earth-100">
           <span className="text-xs font-bold uppercase tracking-widest text-earth-400">Inventory Status</span>
           <span className="text-sm font-medium text-sage-600">Syncing...</span>
        </div>
        <div className="flex justify-between items-center p-4 bg-earth-50 rounded-2xl border border-earth-100">
           <span className="text-xs font-bold uppercase tracking-widest text-earth-400">Order Queue</span>
           <span className="text-sm font-medium text-sage-600">24 Pending</span>
        </div>
      </div>
    </motion.div>
  </div>
);

export default function App() {
  return (
    <Router>
      <StoreProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/:id" element={<ProductDetails />} />
          <Route path="/wholesale" element={<Wholesale />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/shipping" element={<ShippingPolicy />} />
          <Route path="/refunds" element={<Refunds />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
      </StoreProvider>
    </Router>
  );
}

