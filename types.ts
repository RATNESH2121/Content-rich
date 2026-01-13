export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorRole: string;
  readTime: string;
  imageUrl: string;
  authorImageUrl: string;
  date: string;
  content?: string; // HTML or Markdown content
  updatedDate?: string;
  reviewedBy?: string;
}

export interface TreatmentGuide {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  readTime: string;
  complexity: 'Low' | 'Medium' | 'High';
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export enum NavSection {
  Treatments = 'treatments',
  Guides = 'guides',
  Blog = 'blog',
  FAQ = 'faq',
  About = 'about',
  Contact = 'contact'
}