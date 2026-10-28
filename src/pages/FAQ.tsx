import { Link } from 'react-router-dom';
import React from 'react';
import { motion } from 'motion/react';
import { HelpCircle, ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: "What materials do you use for your sustainable bags?",
    a: "We primarily use GOTS-certified organic cotton canvas and high-grade natural jute fibers sourced from sustainable farms in South Asia. Our handles are either organic cotton cord or vegetable-tanned leather."
  },
  {
    q: "Do you offer international wholesale shipping?",
    a: "Yes, we ship wholesale orders globally. We have established routes and logistics hubs that allow us to deliver efficiently to the UAE, UK, and USA."
  },
  {
    q: "Can I customize the bags with my own logo?",
    a: "Absolutely. For corporate and wholesale orders (starting from 100 units), we offer full customization including screen printing with eco-friendly inks and custom embroidery."
  },
  {
    q: "How do I care for my BaggyPK tote?",
    a: "Most of our bags can be spot-cleaned with cold water and mild detergent. We recommend air drying to maintain the structural integrity of the natural fibers. Do not machine dry."
  },
  {
    q: "Are your packaging materials truly plastic-free?",
    a: "Yes. From our mailers (made from cornstarch) to our packing tape (made from recycled paper and water-based adhesive), we are 100% plastic-free in our retail operations."
  }
];

export default function FAQ() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-20"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-sage-600 mb-4 block">Knowledge Base</span>
        <h1 className="text-5xl md:text-7xl font-serif font-light mb-6">Frequently <span className="italic">Asked</span></h1>
        <p className="text-earth-600 font-sans tracking-wide">Common inquiries about our heritage, craft, and mission.</p>
      </motion.div>

      <div className="space-y-6">
        {FAQS.map((faq, idx) => (
          <details key={idx} className="group bg-white rounded-[2rem] border border-earth-100 shadow-sm overflow-hidden transition-all hover:border-earth-300">
            <summary className="flex items-center justify-between p-8 cursor-pointer list-none list-outside">
              <h3 className="text-lg md:text-xl font-serif font-bold text-earth-900 pr-8">{faq.q}</h3>
              <div className="bg-earth-100 p-2 rounded-full group-open:rotate-180 transition-transform">
                <ChevronDown className="w-5 h-5" />
              </div>
            </summary>
            <div className="px-8 pb-8 text-earth-600 leading-relaxed font-sans text-sm md:text-base border-t border-earth-50 pt-6">
              {faq.a}
            </div>
          </details>
        ))}
      </div>

      <div className="mt-24 p-12 bg-earth-900 rounded-[3rem] text-center text-white">
        <h3 className="text-2xl font-serif font-bold mb-4">Still have questions?</h3>
        <p className="text-earth-400 mb-8 max-w-sm mx-auto">Our human support team is ready to assist you with bespoke requests or order updates.</p>
        <Link to="/contact" className="inline-block bg-white text-earth-900 px-8 py-4 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-earth-200 transition-colors">
          Contact Support
        </Link>
      </div>
    </div>
  );
}
