import React from 'react';
import { motion } from 'motion/react';
import { Truck, Globe, ShieldCheck, Clock } from 'lucide-react';

export default function ShippingPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl md:text-7xl font-serif font-light mb-6">Shipping <span className="italic">Policy</span></h1>
        <p className="text-earth-600 font-sans tracking-wide">Global distribution with local care.</p>
      </motion.div>

      <div className="space-y-16">
        <section>
          <div className="flex items-center gap-4 mb-6">
            <Globe className="w-6 h-6 text-sage-600" />
            <h2 className="text-2xl font-serif font-bold">International Reach</h2>
          </div>
          <p className="text-earth-700 leading-relaxed mb-6">
            BaggyPK delivers premium sustainable packaging across Pakistan, UAE, and to select international markets including the UK, USA, and Europe. We partner with carbon-neutral logistics providers to ensure your delivery is as eco-friendly as the products inside.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 bg-white rounded-3xl border border-earth-100 italic">
              "Every international shipment is fully insured and tracked from our Lahore studio to your doorstep."
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 py-12 border-y border-earth-200">
          <div>
            <h3 className="font-serif font-bold text-xl mb-4">Delivery Timelines</h3>
            <ul className="space-y-4 text-earth-600 text-sm">
              <li className="flex justify-between border-b pb-2"><span>Pakistan (Major Cities)</span> <span className="font-bold">3-5 Days</span></li>
              <li className="flex justify-between border-b pb-2"><span>UAE / GCC</span> <span className="font-bold">5-7 Days</span></li>
              <li className="flex justify-between border-b pb-2"><span>UK / Europe</span> <span className="font-bold">10-14 Days</span></li>
              <li className="flex justify-between border-b pb-2"><span>North America</span> <span className="font-bold">12-16 Days</span></li>
            </ul>
          </div>
          <div>
            <h3 className="font-serif font-bold text-xl mb-4">Handling & Processing</h3>
            <p className="text-sm text-earth-600 leading-relaxed">
              Standard orders are processed within 48 hours. Custom corporate orders and wholesale batches have specific lead times discussed during the inquiry phase (typically 2-4 weeks depending on volume).
            </p>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-4 mb-6">
            <ShieldCheck className="w-6 h-6 text-sage-600" />
            <h2 className="text-2xl font-serif font-bold">Packaging & Safety</h2>
          </div>
          <p className="text-earth-700 leading-relaxed">
            We use only biodegradable mailers and recycled paper buffers in our shipping. No single-use plastics are used in our logistics chain. If you receive a package that appears damaged, please contact us within 24 hours of receipt.
          </p>
        </section>
      </div>
    </div>
  );
}
