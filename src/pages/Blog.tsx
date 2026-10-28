import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';

export default function Blog() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-20"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-sage-600 mb-4 block">The Baggy Journal</span>
        <h1 className="text-6xl md:text-8xl font-serif font-light mb-8">Stories of <span className="italic text-earth-900">Impact.</span></h1>
        <p className="text-earth-600 font-sans tracking-wide max-w-2xl mx-auto text-lg">
          Insights into heritage craft, sustainable innovation, and the future of conscious commerce.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {BLOG_POSTS.map((post, idx) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="group"
          >
            <Link to={`/blog/${post.id}`} className="block">
            <div className="relative aspect-[16/10] bg-earth-200 rounded-[2.5rem] overflow-hidden mb-8 border border-earth-900/5 shadow-sm">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute top-6 left-6">
                <span className="bg-white/90 backdrop-blur-md text-earth-900 text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-lg">
                  {post.category}
                </span>
              </div>
            </div>

            <div className="space-y-4 px-2 text-left">
              <div className="flex items-center gap-4 text-earth-400 text-[10px] font-bold uppercase tracking-widest">
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                <span className="w-1 h-1 bg-earth-200 rounded-full" />
                <span>{post.date}</span>
              </div>
              
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-earth-900 group-hover:text-sage-600 transition-colors leading-tight">
                {post.title}
              </h2>
              
              <p className="text-earth-600 text-sm leading-relaxed line-clamp-2">
                {post.excerpt}
              </p>

              <div className="pt-4 flex items-center gap-2 text-sage-600 font-bold uppercase tracking-widest text-[10px] group-hover:translate-x-2 transition-transform">
                Read Narrative <ArrowRight className="w-4 h-4" />
              </div>
            </div>
            </Link>
          </motion.article>
        ))}
      </div>

      <div className="mt-32 p-16 md:p-24 bg-sage-500 rounded-[4rem] text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sage-600 to-transparent opacity-50" />
        <div className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Join the conscious movement.</h2>
          <p className="text-sage-100 mb-12 max-w-lg mx-auto text-lg font-light leading-relaxed">
            Subscribe to receive our latest insights on sustainability and exclusive previews of new artisan collections.
          </p>
          {subscribed ? (
            <p className="text-xl font-serif" role="status">Thank you for subscribing. Look out for our next letter.</p>
          ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubscribed(true);
            }}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              required
              type="email" 
              placeholder="Your email address" 
              className="flex-grow bg-white/10 backdrop-blur-md border border-white/20 px-8 py-5 rounded-full placeholder:text-white/60 text-white outline-none focus:ring-2 focus:ring-white/30"
            />
            <button type="submit" className="bg-white text-sage-600 px-10 py-5 rounded-full font-bold uppercase tracking-widest text-[10px] hover:shadow-2xl transition-all shadow-xl shadow-sage-900/20 active:scale-95">
              Subscribe
            </button>
          </form>
          )}
        </div>
      </div>
    </div>
  );
}
