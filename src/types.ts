export interface Product {
  id: string;
  name: string;
  category: 'Tote Bags' | 'Canvas Bags' | 'Jute Bags' | 'Eco Packaging' | 'Corporate Bags';
  price: number;
  description: string;
  images: string[];
  features: string[];
  specs: Record<string, string>;
  isNew?: boolean;
  isPopular?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface InquiryForm {
  name: string;
  email: string;
  company: string;
  quantity: number;
  message: string;
  category: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  readTime: string;
  category: string;
}
