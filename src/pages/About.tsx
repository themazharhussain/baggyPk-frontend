import React from 'react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="flex flex-col">
       <section className="py-24 max-w-7xl mx-auto px-6 md:px-12 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-6xl md:text-8xl font-serif font-light mb-12">The BaggyPK <span className="italic">Story.</span></h1>
          <p className="text-xl text-earth-700 leading-relaxed font-sans font-light">
            Born in the vibrant streets of Lahore and crafted for the global conscious consumer, BaggyPK is a bridge between traditional Pakistani heritage and modern sustainability.
          </p>
        </motion.div>
      </section>

      <section className="relative h-[460px] md:h-[600px] w-full overflow-hidden">
        <img 
          src="/images/scenes/collection-wide.svg"
          alt="The BaggyPK collection of jute, canvas and corporate bags"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-earth-900/55 flex items-center justify-center p-6 text-center">
           <p className="text-3xl md:text-5xl font-serif text-white max-w-4xl tracking-tight leading-tight">
            "We believe that luxury should not cost the earth, and tradition should not be forgotten."
           </p>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
        <div>
          <h2 className="text-4xl font-serif font-bold mb-8">From Pakistan to the World.</h2>
          <div className="space-y-6 text-earth-700 leading-relaxed">
            <p>
              Pakistan has a rich history of textile craftsmanship. We realized that this heritage was the perfect answer to the world's plastic packaging crisis. By combining local jute and cotton with contemporary design, we created something truly unique.
            </p>
            <p>
              What started as a small studio in 2021 has grown into an international brand shipping to over 12 countries. Our team consists of local artisans, designers, and environmentalists working together to redefine packaging.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-6">
             <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-xl">
               <img src="/images/products/heritage-tote.svg" alt="The Heritage Tote" loading="lazy" className="w-full h-full object-cover" />
             </div>
             <div className="bg-sage-600 p-8 rounded-3xl text-white">
                <h4 className="text-3xl font-serif font-bold mb-2">2021</h4>
                <p className="text-xs uppercase tracking-widest text-sage-200">Year Founded</p>
             </div>
          </div>
          <div className="space-y-6 pt-12">
             <div className="bg-earth-200 p-8 rounded-3xl text-earth-900 border border-earth-300">
                <h4 className="text-3xl font-serif font-bold mb-2">Lahore</h4>
                <p className="text-xs uppercase tracking-widest text-earth-500">Global Hub</p>
             </div>
             <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-xl">
               <img src="/images/products/desert-bloom.svg" alt="The Desert Bloom canvas bag" loading="lazy" className="w-full h-full object-cover" />
             </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-earth-900 text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
           <h2 className="text-4xl font-serif font-bold mb-16 underline decoration-sage-500 underline-offset-8">Our Vision</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              <div>
                <h4 className="text-2xl font-serif italic mb-6">Empowerment</h4>
                <p className="text-earth-400 text-sm leading-relaxed">Creating sustainable livelihoods for local communities and reviving dying crafts.</p>
              </div>
              <div>
                <h4 className="text-2xl font-serif italic mb-6">Innovation</h4>
                <p className="text-earth-400 text-sm leading-relaxed">Developing new bio-materials and production methods that respect the earth.</p>
              </div>
              <div>
                <h4 className="text-2xl font-serif italic mb-6">Scalability</h4>
                <p className="text-earth-400 text-sm leading-relaxed">Making sustainable luxury accessible to everyone, everywhere.</p>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
