import { BlogPost, Product, Testimonial } from './types';

const IMG = '/images';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'The Heritage Tote',
    category: 'Tote Bags',
    price: 4500,
    description: 'A premium canvas tote bag handcrafted by local artisans in Lahore. Features premium leather handles and a reinforced bottom for durability. Perfect for daily commutes or weekend getaways.',
    images: [
      `${IMG}/products/heritage-tote.svg`,
      `${IMG}/products/heritage-tote-alt.svg`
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
      `${IMG}/products/eco-packaging.svg`,
      `${IMG}/products/eco-packaging-alt.svg`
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
      `${IMG}/products/desert-bloom.svg`,
      `${IMG}/products/desert-bloom-alt.svg`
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
      `${IMG}/products/jute-carryall.svg`,
      `${IMG}/products/jute-carryall-alt.svg`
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
      `${IMG}/products/executive-tote.svg`,
      `${IMG}/products/executive-tote-alt.svg`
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
      `${IMG}/products/minimalist-shopper.svg`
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
    avatar: ''
  },
  {
    id: '2',
    name: 'Omar Khan',
    role: 'Procurement Lead, Dubai hospitality group',
    content: 'For our corporate gifting needs, BaggyPK delivered heritage quality with international standards. Truly impressive.',
    avatar: ''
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
    content: 'For decades, South Asia has been the workshop of global fast fashion. Today, a new generation of makers is using that same skill to build something slower and better.\n\nIn Lahore, Karachi and Faisalabad, small studios are pairing traditional techniques such as hand embroidery, block printing and natural dyeing with modern design and fair wages. The result is fewer, better pieces that are made to last.\n\nBuyers are paying attention. Retailers in the UAE and Europe increasingly ask where a product was made, by whom, and from what. Transparent supply chains are no longer a nice-to-have; they are part of the product.\n\nAt BaggyPK we work directly with artisan workshops, publish what our materials are made of, and design every bag to be repaired rather than replaced.',
    author: 'Ayesha Malik',
    date: 'May 12, 2024',
    image: `${IMG}/scenes/journal-ethical.svg`,
    readTime: '5 min read',
    category: 'Industry'
  },
  {
    id: '2',
    title: 'Why Jute is the Golden Fiber of Sustainability',
    excerpt: 'Exploring the biological and environmental benefits of using jute over traditional synthetic fibers.',
    content: 'Jute is often called the golden fibre, and for good reason. It grows quickly with little water, needs almost no pesticides, and absorbs a large amount of carbon dioxide while it grows.\n\nOnce harvested, jute is strong, breathable and fully biodegradable. A jute bag that reaches the end of its life returns to the soil in months, not centuries.\n\nIts rough texture used to limit jute to sacks and rope. By blending it with cotton linings, leather trims and careful finishing, we turn it into something that belongs in a boutique as much as a market.\n\nEvery Raw Jute Carryall starts as fibre grown in the Indus delta region and is woven, cut and stitched by hand.',
    author: 'Dr. Faisal Qureshi',
    date: 'April 28, 2024',
    image: `${IMG}/scenes/journal-jute.svg`,
    readTime: '4 min read',
    category: 'Materials'
  },
  {
    id: '3',
    title: 'Behind the Design: The Heritage Tote',
    excerpt: 'A deep dive into the 6-month design process of our signature most-loved carryall.',
    content: 'The Heritage Tote took six months and fourteen prototypes to get right.\n\nWe started with a simple brief: a canvas tote you could carry every day for ten years. That meant a 16oz canvas body, full-grain leather handles that age well, and a reinforced base that keeps its shape when loaded with a laptop and groceries.\n\nThe hardest part was the handles. Early versions were too thin and cut into the shoulder; later ones were too stiff. The final design uses a folded leather strap stitched along its length, riveted at four points.\n\nEach tote is finished by hand in our Lahore studio and checked seam by seam before it ships.',
    author: 'Zainab Rashid',
    date: 'April 15, 2024',
    image: `${IMG}/scenes/journal-design.svg`,
    readTime: '6 min read',
    category: 'Design'
  }
];
