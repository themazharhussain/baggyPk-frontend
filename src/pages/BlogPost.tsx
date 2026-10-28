import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../constants';
import NotFound from './NotFound';

export default function BlogPost() {
  const { id } = useParams();
  const post = BLOG_POSTS.find((p) => p.id === id);
  if (!post) return <NotFound />;
  const others = BLOG_POSTS.filter((p) => p.id !== post.id);

  return (
    <article className="max-w-4xl mx-auto px-6 md:px-12 py-16">
      <Link to="/blog" className="inline-flex items-center gap-2 text-earth-500 hover:text-earth-900 transition-colors mb-10 group">
        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-medium uppercase tracking-widest">The Journal</span>
      </Link>

      <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-sage-600 mb-4 block">{post.category}</span>
        <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight mb-6">{post.title}</h1>
        <div className="flex flex-wrap items-center gap-4 text-earth-500 text-xs font-bold uppercase tracking-widest">
          <span>By {post.author}</span>
          <span className="w-1 h-1 bg-earth-300 rounded-full" />
          <span>{post.date}</span>
          <span className="w-1 h-1 bg-earth-300 rounded-full" />
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
        </div>
      </motion.header>

      <div className="aspect-[16/10] rounded-[2.5rem] overflow-hidden mb-14 bg-earth-200">
        <img src={post.image} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="max-w-2xl mx-auto space-y-6 text-lg leading-relaxed text-earth-800">
        <p className="text-2xl font-serif text-earth-900">{post.excerpt}</p>
        {post.content.split('\n\n').map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <aside className="mt-24 pt-12 border-t border-earth-200">
        <h2 className="font-serif text-3xl mb-8">Keep reading</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {others.map((p) => (
            <Link key={p.id} to={`/blog/${p.id}`} className="group flex gap-5 items-center">
              <div className="w-32 aspect-[16/10] rounded-2xl overflow-hidden bg-earth-200 flex-shrink-0">
                <img src={p.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-sage-600 mb-1">{p.category}</p>
                <p className="font-serif text-xl leading-tight group-hover:text-sage-600 transition-colors">{p.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </aside>
    </article>
  );
}
