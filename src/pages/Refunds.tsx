import React from 'react';
import { motion } from 'motion/react';
import { RotateCcw, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Refunds() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl md:text-7xl font-serif font-light mb-6">Returns & <span className="italic">Refunds</span></h1>
        <p className="text-earth-600 font-sans tracking-wide">Our commitment to your satisfaction is as strong as our bags.</p>
      </motion.div>

      <div className="space-y-12">
        <div className="p-12 bg-sage-50 rounded-[3rem] border border-sage-100">
          <div className="flex items-center gap-4 mb-6">
            <RotateCcw className="w-8 h-8 text-sage-600" />
            <h2 className="text-2xl font-serif font-bold text-earth-900">30-Day Luxury Guarantee</h2>
          </div>
          <p className="text-earth-700 leading-relaxed">
            If you are not completely satisfied with your BaggyPK purchase, we offer a 30-day return policy for all standard retail items. The items must be unused, unwashed, and in their original eco-packaging.
          </p>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="text-xl font-serif font-bold">Refund Process</h3>
            <ol className="space-y-4 text-earth-600 text-sm list-decimal pl-4">
              <li>Email hello@baggypk.com with your order number.</li>
              <li>Wait for our return authorization and shipping instructions.</li>
              <li>Package the items securely using original materials.</li>
              <li>Once received, we process refunds within 5-7 business days.</li>
            </ol>
          </div>
          <div className="space-y-6">
            <h3 className="text-xl font-serif font-bold">Exceptions</h3>
            <ul className="space-y-4 text-earth-600 text-sm">
              <li className="flex gap-3"><AlertCircle className="w-4 h-4 text-earth-400 flex-shrink-0" /> Custom branded corporate bags are non-refundable.</li>
              <li className="flex gap-3"><AlertCircle className="w-4 h-4 text-earth-400 flex-shrink-0" /> Wholesale lots damaged due to improper storage.</li>
              <li className="flex gap-3"><AlertCircle className="w-4 h-4 text-earth-400 flex-shrink-0" /> Final sale or clearance items.</li>
            </ul>
          </div>
        </section>

        <section className="pt-12 border-t border-earth-200 text-center">
            <p className="text-earth-500 italic max-w-2xl mx-auto">
              "We strive for perfection, but we understand that sometimes things change. Our team is here to ensure a smooth transition, whether you're keeping your bag or passing it back."
            </p>
        </section>
      </div>
    </div>
  );
}
