import React from 'react';
import { Mail, MapPin, Phone, Instagram, Linkedin, Globe } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-6xl md:text-7xl font-serif font-light mb-8">Let's <span className="italic">connect.</span></h1>
          <p className="text-xl text-earth-700 leading-relaxed font-sans font-light mb-12">
            Have questions about our collection or interested in a partnership? We're here to help you transition to sustainable luxury.
          </p>

          <div className="space-y-10">
            <div className="flex gap-6 items-start">
               <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg text-sage-600 flex-shrink-0">
                 <Mail className="w-6 h-6" />
               </div>
               <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-earth-400 mb-2">Email Us</h4>
                  <p className="text-lg font-serif">hello@baggypk.com</p>
                  <p className="text-sm text-earth-500">For general inquiries and press</p>
               </div>
            </div>

            <div className="flex gap-6 items-start">
               <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg text-sage-600 flex-shrink-0">
                 <MapPin className="w-6 h-6" />
               </div>
               <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-earth-400 mb-2">Head Studio</h4>
                  <p className="text-lg font-serif">Industrial Area II, Gulberg III</p>
                  <p className="text-sm text-earth-500">Lahore, Punjab - Pakistan</p>
               </div>
            </div>

            <div className="flex gap-6 items-start">
               <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg text-sage-600 flex-shrink-0">
                 <Globe className="w-6 h-6" />
               </div>
               <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-earth-400 mb-2">Regional Hubs</h4>
                  <p className="text-lg font-serif">Dubai Design District (d3)</p>
                  <p className="text-sm text-earth-500">UAE & GCC Operational Center</p>
               </div>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-earth-200">
             <h4 className="text-xs font-bold uppercase tracking-widest text-earth-400 mb-6">Social Presence</h4>
             <div className="flex gap-6">
                <a href="#" className="p-3 bg-white rounded-xl shadow-md hover:text-sage-600 transition-all"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="p-3 bg-white rounded-xl shadow-md hover:text-sage-600 transition-all"><Linkedin className="w-5 h-5" /></a>
                <a href="#" className="p-3 bg-white rounded-xl shadow-md hover:text-sage-600 transition-all"><Globe className="w-5 h-5" /></a>
             </div>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border border-earth-100"
        >
          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-2">
                 <label className="text-[10px] font-bold uppercase tracking-widest text-earth-400">First Name</label>
                 <input className="w-full bg-earth-50 border-none rounded-xl px-4 py-4 focus:ring-2 focus:ring-sage-200 outline-none" placeholder="Ali" />
               </div>
               <div className="space-y-2">
                 <label className="text-[10px] font-bold uppercase tracking-widest text-earth-400">Last Name</label>
                 <input className="w-full bg-earth-50 border-none rounded-xl px-4 py-4 focus:ring-2 focus:ring-sage-200 outline-none" placeholder="Hussain" />
               </div>
            </div>
            <div className="space-y-2">
               <label className="text-[10px] font-bold uppercase tracking-widest text-earth-400">Email Address</label>
               <input type="email" className="w-full bg-earth-50 border-none rounded-xl px-4 py-4 focus:ring-2 focus:ring-sage-200 outline-none" placeholder="ali@example.com" />
            </div>
            <div className="space-y-2">
               <label className="text-[10px] font-bold uppercase tracking-widest text-earth-400">Subject</label>
               <select className="w-full bg-earth-50 border-none rounded-xl px-4 py-4 focus:ring-2 focus:ring-sage-200 outline-none appearance-none">
                 <option>General Inquiry</option>
                 <option>Order Support</option>
                 <option>Custom Projects</option>
                 <option>Careers</option>
               </select>
            </div>
            <div className="space-y-2">
               <label className="text-[10px] font-bold uppercase tracking-widest text-earth-400">Your Message</label>
               <textarea rows={5} className="w-full bg-earth-50 border-none rounded-xl px-4 py-4 focus:ring-2 focus:ring-sage-200 outline-none resize-none" placeholder="How can we help you?"></textarea>
            </div>
            <button className="w-full bg-earth-900 text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-earth-800 transition-all shadow-xl shadow-earth-200">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
