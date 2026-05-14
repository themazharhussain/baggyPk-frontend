import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Droplet, Wind, Mountain, Recycle } from 'lucide-react';

export default function Sustainability() {
  return (
    <div className="flex flex-col">
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-sage-600 font-bold uppercase tracking-[0.2em] text-xs mb-6 block">Our Commitment</span>
            <h1 className="text-5xl md:text-7xl font-serif font-light mb-8 leading-tight">Giving more than we <span className="italic">take.</span></h1>
            <p className="text-xl text-earth-700 leading-relaxed font-sans font-light">
              BaggyPK was founded on a simple realization: the packaging we use for moments should not last for centuries. Our mission is to eliminate single-use plastic through artisanal replacement.
            </p>
          </motion.div>
          <div className="relative">
            <div className="aspect-square rounded-[4rem] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000" 
                alt="Nature and Sustainability" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-10 rounded-[2rem] shadow-2xl max-w-xs border border-earth-100 hidden md:block">
              <p className="text-sm font-serif italic text-earth-800">"We don't inherit the earth from our ancestors, we borrow it from our children."</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white border-y border-earth-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-serif font-bold mb-6">The Zero-Waste Lifecycle</h2>
            <p className="text-earth-600">From the cotton fields of Punjab to our solar-powered studio, every step is optimized for the planet.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Leaf, title: "100% Organic", desc: "Crafted using non-GMO cotton and jute fibers." },
              { icon: Droplet, title: "Water Saving", desc: "Our dying process uses 70% less water than industry standard." },
              { icon: Wind, title: "Carbon Neutral", desc: "Offsetting 100% of our global shipping emissions." },
              { icon: Recycle, title: "Circular Economy", desc: "Programs to repair or recycle your BaggyPK pieces." }
            ].map((item, idx) => (
              <div key={idx} className="p-10 rounded-3xl bg-earth-50 border border-earth-100 hover:border-sage-300 transition-all group">
                <item.icon className="w-10 h-10 text-sage-600 mb-6 group-hover:scale-110 transition-transform" />
                <h4 className="text-lg font-serif font-bold mb-4">{item.title}</h4>
                <p className="text-sm text-earth-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-earth-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="order-2 md:order-1 flex grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="https://images.unsplash.com/photo-1463171359979-330b66a3589b?auto=format&fit=crop&q=80&w=600" className="rounded-2xl" />
                <img src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600" className="rounded-2xl" />
              </div>
              <div className="space-y-4 mt-8">
                <img src="https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=600" className="rounded-2xl" />
                <img src="https://images.unsplash.com/photo-1605613304394-84117ad0b6b2?auto=format&fit=crop&q=80&w=600" className="rounded-2xl" />
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl font-serif font-bold mb-8 italic">Better Materials,<br/><span className="not-italic">Better Future.</span></h2>
              <p className="text-earth-700 leading-relaxed mb-8">
                Our materials are selected for durability and degradation. When your BaggyPK bag eventually reaches the end of its long life, it can return to the earth without leaving a trace.
              </p>
              <ul className="space-y-4 text-earth-900 font-medium">
                <li className="flex gap-3 items-center"><Leaf className="w-5 h-5 text-sage-600" /> Untreated Heavy Canvas</li>
                <li className="flex gap-3 items-center"><Leaf className="w-5 h-5 text-sage-600" /> Natural Jute Fiber</li>
                <li className="flex gap-3 items-center"><Leaf className="w-5 h-5 text-sage-600" /> Water-Based Inks</li>
                <li className="flex gap-3 items-center"><Leaf className="w-5 h-5 text-sage-600" /> Fair-Trade Sourcing</li>
              </ul>
            </div>
           </div>
        </div>
      </section>
    </div>
  );
}
