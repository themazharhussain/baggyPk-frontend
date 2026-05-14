import { Product, Testimonial } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'The Heritage Tote',
    category: 'Tote Bags',
    price: 4500,
    description: 'A premium canvas tote bag handcrafted by local artisans in Lahore. Features premium leather handles and a reinforced bottom for durability. Perfect for daily commutes or weekend getaways.',
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1614179662397-224424beaf1e?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Sustainably sourced canvas', 'Full-grain leather handles', 'Internal pocket', 'Reinforced base'],
    specs: { material: '16oz Canvas', dimensions: '15" x 12" x 4"', weight: '450g' },
    isNew: true,
    isPopular: true
  },
  {
    id: '2',
    name: 'Eco-Packaging Set',
    category: 'Eco Packaging',
    price: 2500,
    description: 'Zero-waste packaging solution for modern retailers. Includes biodegradable mailers and recycled paper wraps. Designed to minimize your brand\'s carbon footprint.',
    images: [
      'https://images.unsplash.com/photo-1605613304394-84117ad0b6b2?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1620987278429-ca17826dbb47?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['100% Compostable', 'Recycled materials', 'Minimalist design', 'Plastic-free'],
    specs: { items: '25 mailers, 50 sheets', material: 'Cornstarch & Recycled paper' }
  },
  {
    id: '3',
    name: 'Desert Bloom Canvas',
    category: 'Canvas Bags',
    price: 3200,
    description: 'Inspired by the landscapes of Sindh, this minimalist canvas bag is perfect for daily essentials and weekend trips. Features local embroidery accents.',
    images: [
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1597484662317-9bd773efdf58?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Double-stitched seams', 'Eco-friendly dyes', 'Unisex design'],
    specs: { material: 'Heavy Canvas', dimensions: '14" x 14"', weight: '350g' },
    isPopular: true
  },
  {
    id: '4',
    name: 'Raw Jute Carryall',
    category: 'Jute Bags',
    price: 3800,
    description: 'A sophisticated take on the traditional jute bag. Lined with organic cotton for a premium interior feel. Durable enough for the market, elegant enough for the office.',
    images: [
      'https://images.unsplash.com/photo-1614179662397-224424beaf1e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Golden jute fiber', 'Organic cotton lining', 'Bamboo handles', 'Water-resistant coating'],
    specs: { material: 'Premium Jute', dimensions: '16" x 13" x 5"', weight: '600g' }
  },
  {
    id: '5',
    name: 'Corporate Executive Tote',
    category: 'Corporate Bags',
    price: 7500,
    description: 'Premium corporate messaging deserves a premium carrier. Our executive tote is designed for VIP gifting and conference essentials.',
    images: [
      'https://images.unsplash.com/photo-1521335629791-ce4aec67dd15?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Reinforced laptop sleeve', 'Embroidered branding', 'Premium trim', 'Limited edition'],
    specs: { material: 'Premium Blend', dimensions: '17" x 13"', weight: '800g' },
    isNew: true
  },
  {
    id: '6',
    name: 'Minimalist Shopper',
    category: 'Tote Bags',
    price: 1800,
    description: 'The everyday essential. Ultra-lightweight and foldable, making it the perfect companion for your grocery runs or city walks.',
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800'
    ],
    features: ['Foldable design', 'Lightweight canvas', 'Easy wash'],
    specs: { material: 'Light Canvas', dimensions: '12" x 15"', weight: '150g' }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Ahmed',
    role: 'Founder, Conscious Collective',
    content: 'BaggyPK has transformed our product shipping. The quality of their eco-packaging is unmatched in the local market.',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: '2',
    name: 'Omar Khan',
    role: 'Procurement Head, Hyatt Regency UAE',
    content: 'For our corporate gifting needs, BaggyPK delivered heritage quality with international standards. Truly impressive.',
    avatar: 'https://i.pravatar.cc/150?u=omar'
  }
];

export const NAVIGATION = [
  { name: 'Shop', href: '/shop' },
  { name: 'Wholesale', href: '/wholesale' },
  { name: 'Sustainability', href: '/sustainability' },
  { name: 'Journal', href: '/blog' },
  { name: 'Our Story', href: '/about' },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Ethical Fashion in South Asia',
    excerpt: 'How local artisans are steering the conversation towards slow fashion and sustainable textiles.',
    content: 'Full content here...',
    author: 'Ayesha Malik',
    date: 'May 12, 2024',
    image: 'https://images.unsplash.com/photo-1590736704728-f472d5118576?auto=format&fit=crop&q=80&w=800',
    readTime: '5 min read',
    category: 'Industry'
  },
  {
    id: '2',
    title: 'Why Jute is the Golden Fiber of Sustainability',
    excerpt: 'Exploring the biological and environmental benefits of using jute over traditional synthetic fibers.',
    content: 'Full content here...',
    author: 'Dr. Faisal Qureshi',
    date: 'April 28, 2024',
    image: 'https://images.unsplash.com/photo-1620987278429-ca17826dbb47?auto=format&fit=crop&q=80&w=800',
    readTime: '4 min read',
    category: 'Materials'
  },
  {
    id: '3',
    title: 'Behind the Design: The Heritage Heritage Tote',
    excerpt: 'A deep dive into the 6-month design process of our signature most-loved carryall.',
    content: 'Full content here...',
    author: 'Zainab Rashid',
    date: 'April 15, 2024',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800',
    readTime: '6 min read',
    category: 'Design'
  }
];
