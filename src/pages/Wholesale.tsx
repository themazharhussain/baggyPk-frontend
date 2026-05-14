import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Building2, PackageCheck, Truck, ShieldCheck } from 'lucide-react';

export default function Wholesale() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-24 bg-sage-600 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif font-light mb-8">Corporate & Wholesale</h1>
            <p className="text-xl text-sage-100 max-w-2xl mx-auto font-sans font-light leading-relaxed">
              Premium sustainable packaging for international brands. Elevate your presence with bespoke designs and industrial-scale production.
            </p>
          </motion.div>
        </div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-white rounded-full blur-[120px]" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-[100px]" />
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h2 className="text-4xl font-serif font-bold mb-12">Built for Scale, <br/><span className="italic text-earth-500 font-light">Committed to Quality.</span></h2>
          
          <div className="space-y-12">
            {[
              { icon: Building2, title: "Custom Branding", desc: "Full custom printing with eco-friendly inks on any bag or packaging style." },
              { icon: PackageCheck, title: "Massive Capacity", desc: "Our Lahore-based studio handles orders from 100 to 100,000+ units monthly." },
              { icon: Truck, title: "Global Fulfillment", desc: "Direct shipping to warehouses in Dubai, London, New York, and beyond." },
              { icon: ShieldCheck, title: "Quality Guarantee", desc: "Rigorous standards and inspections for every single piece we craft." }
            ].map((feature, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-sage-100 text-sage-600 rounded-2xl flex items-center justify-center">
                  <feature.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-serif font-bold mb-2">{feature.title}</h4>
                  <p className="text-earth-600 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[3rem] p-10 md:p-16 border border-earth-200 shadow-2xl relative overflow-hidden">
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="h-full flex flex-col items-center justify-center text-center py-20"
            >
              <div className="w-20 h-20 bg-sage-500 text-white rounded-full flex items-center justify-center mb-8">
                <Send className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-serif font-bold mb-4">Inquiry Received</h3>
              <p className="text-earth-600 mb-8 max-w-xs">Our corporate partnership team will reach out within 24 hours.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="text-sage-600 font-bold uppercase tracking-widest text-xs"
              >
                Send another inquiry
              </button>
            </motion.div>
          ) : (
            <>
              <h3 className="text-2xl font-serif font-bold mb-8">Wholesale Inquiry</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-earth-500">Contact Name</label>
                    <input required className="w-full bg-earth-50 border-none rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-sage-200 outline-none" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-earth-500">Company Name</label>
                    <input required className="w-full bg-earth-50 border-none rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-sage-200 outline-none" placeholder="Acme Luxury" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-earth-500">Business Email</label>
                  <input required type="email" className="w-full bg-earth-50 border-none rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-sage-200 outline-none" placeholder="john@acme.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-earth-500">Interested In</label>
                  <select className="w-full bg-earth-50 border-none rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-sage-200 outline-none appearance-none">
                    <option>Corporate Gift Bags</option>
                    <option>Retail Eco-Packaging</option>
                    <option>Wholesale Stock</option>
                    <option>Custom Projects</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-earth-500">Estimated Quantity</label>
                  <input type="number" className="w-full bg-earth-50 border-none rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-sage-200 outline-none" placeholder="Min 100 units" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-earth-500">Your Vision</label>
                  <textarea rows={4} className="w-full bg-earth-50 border-none rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-sage-200 outline-none resize-none" placeholder="Tell us about your brand and packaging needs..."></textarea>
                </div>
                <button type="submit" className="w-full bg-sage-600 text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-sage-700 transition-all shadow-xl shadow-sage-200">
                  Send Inquiry
                </button>
              </form>
            </>
          )}
        </div>
      </section>

      <section className="pb-24 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="p-12 md:p-20 bg-earth-900 rounded-[3rem] text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">Join our Global Retailer Network.</h2>
          <p className="text-earth-400 max-w-2xl mx-auto mb-12">
            We are currently expanding our wholesale presence across UAE, UK, and USA. Become a partner and bring BaggyPK sustainability to your customers.
          </p>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
            {/* Logo placeholders */}
            <span className="text-2xl font-serif font-bold text-white tracking-widest">BRAND-A</span>
            <span className="text-2xl font-serif font-bold text-white tracking-widest">BRAND-B</span>
            <span className="text-2xl font-serif font-bold text-white tracking-widest">BRAND-C</span>
            <span className="text-2xl font-serif font-bold text-white tracking-widest">BRAND-D</span>
          </div>
        </div>
      </section>
    </div>
  );
}
