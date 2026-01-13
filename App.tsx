import React, { useState } from 'react';
import {
  Search, Menu, X, ChevronRight, Stethoscope, BookOpen,
  ShieldCheck, Award, Star, Activity, Sparkles, Send, BrainCircuit, User,
  MessageCircle, Filter, Phone, MapPin, Calendar, CheckCircle, Clock
} from 'lucide-react';
import { Section, SectionHeading, Badge } from './components/LayoutComponents';
import Article from './pages/Article';
import { BlogPost, TreatmentGuide, FAQItem } from './types';


// --- Mock Data ---

const TREATMENTS: TreatmentGuide[] = [
  { id: '1', title: 'Dental Implants', description: 'The gold standard for replacing missing teeth with natural-looking results.', icon: 'implant', readTime: '8 min read', complexity: 'High' },
  { id: '2', title: 'Invisalign® Therapy', description: 'Clear aligners to straighten your smile discreetly and comfortably.', icon: 'aligner', readTime: '5 min read', complexity: 'Medium' },
  { id: '3', title: 'Root Canal Therapy', description: 'Save your natural tooth and eliminate pain with modern endodontics.', icon: 'root', readTime: '6 min read', complexity: 'Medium' },
  { id: '4', title: 'Cosmetic Veneers', description: 'Transform your smile aesthetics with custom-crafted porcelain shells.', icon: 'veneer', readTime: '4 min read', complexity: 'Low' },
];

const BLOG_POSTS: BlogPost[] = [
  {
    id: '101',
    title: 'The Truth About Fluoride: Fact vs. Fiction',
    excerpt: 'Debunking common myths about fluoride and understanding its essential role in enamel protection.',
    category: 'Kids',
    author: 'Dr. Sarah Mitchell',
    authorRole: 'Chief Orthodontist',
    readTime: '6 min read',
    // Image: Bright smile / brushing
    imageUrl: 'https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&q=80&w=600',
    // Image: Professional Female Doctor
    authorImageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea86b48e?auto=format&fit=crop&q=80&w=200',
    date: 'Oct 12, 2023',
    updatedDate: 'Jan 2026',
    reviewedBy: 'Dr. Sarah Mitchell'
  },
  {
    id: '102',
    title: 'Why Do My Gums Bleed When I Floss?',
    excerpt: 'Gingivitis is more common than you think. Here is how to reverse early gum disease at home.',
    category: 'RCT',
    author: 'Dr. James Wilson',
    authorRole: 'Periodontist',
    readTime: '4 min read',
    // Image: Dental Tools
    imageUrl: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600',
    // Image: Professional Male Doctor
    authorImageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200',
    date: 'Sep 28, 2023',
    updatedDate: 'Jan 2026',
    reviewedBy: 'Dr. Sarah Mitchell'
  },
  {
    id: '103',
    title: 'Understanding Sleep Apnea and Oral Appliances',
    excerpt: 'How your dentist can help you sleep better without a bulky CPAP machine.',
    category: 'Implants',
    author: 'Dr. Sarah Mitchell',
    authorRole: 'Chief Orthodontist',
    readTime: '10 min read',
    // Image: Dentist Consultation
    imageUrl: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=600',
    // Image: Professional Female Doctor
    authorImageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea86b48e?auto=format&fit=crop&q=80&w=200',
    date: 'Sep 15, 2023',
    updatedDate: 'Jan 2026',
    reviewedBy: 'Dr. James Wilson'
  },
];

const FAQS: FAQItem[] = [
  { category: 'General', question: 'How often should I really visit the dentist?', answer: 'For most patients, every 6 months is standard. However, high-risk patients may need visits every 3-4 months.' },
  { category: 'Implants', question: 'Are dental implants painful?', answer: 'Most patients report less discomfort than a tooth extraction. We use local anesthesia and sedation options.' },
  { category: 'EMI / Payments', question: 'Do you offer EMI or flexible payments?', answer: 'Yes! We offer 0% interest EMI options through major banks and health financing partners like Bajaj Finserv.' },
  { category: 'Kids', question: 'When should my child first see a dentist?', answer: 'The American Academy of Pediatric Dentistry recommends the first visit by the first birthday or within 6 months of the first tooth erupting.' },
  { category: 'Cosmetic', question: 'How long do porcelain veneers last?', answer: 'With proper care and maintenance, porcelain veneers can last anywhere from 10 to 15 years before needing replacement.' },
  { category: 'Emergency', question: 'What qualifies as a dental emergency?', answer: 'Severe pain, knocked-out teeth, loose permanent teeth, or excessive bleeding require immediate attention. Call us 24/7.' },
  { category: 'Orthodontics', question: 'Is Invisalign faster than braces?', answer: 'It depends on the complexity of the case. In many mild to moderate alignment cases, clear aligners can be faster than traditional metal braces.' },

];

// --- Sub-Components ---

const Header: React.FC<{ onSearch: () => void }> = ({ onSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-md z-50 border-b border-slate-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <Sparkles className="h-6 w-6 text-medical-600 mr-2" />
            <span className="font-serif font-bold text-xl text-slate-900 tracking-tight">Lumina Dental</span>
          </div>

          <div className="hidden md:flex space-x-8 items-center">
            <a href="#treatments" className="text-sm font-medium text-slate-600 hover:text-medical-600 transition-colors">Treatments</a>
            <a href="#guides" className="text-sm font-medium text-slate-600 hover:text-medical-600 transition-colors">Patient Guides</a>
            <a href="#blog" className="text-sm font-medium text-slate-600 hover:text-medical-600 transition-colors">Journal</a>
            <a href="#faq" className="text-sm font-medium text-slate-600 hover:text-medical-600 transition-colors">FAQs</a>
            <button
              onClick={onSearch}
              className="flex items-center px-4 py-2 bg-slate-50 rounded-full text-slate-500 text-sm hover:bg-slate-100 hover:text-medical-600 transition-all border border-slate-200"
            >
              <Search className="w-4 h-4 mr-2" />
              <span>Ask AI Assistant...</span>
            </button>
            <button className="bg-medical-800 text-white px-5 py-2 rounded text-sm font-medium hover:bg-medical-900 transition-colors shadow-sm">
              Book Consult
            </button>
          </div>

          <div className="flex items-center md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-500">
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 py-4 px-4 space-y-4">
          <a href="#treatments" className="block text-slate-700 font-medium">Treatments</a>
          <a href="#blog" className="block text-slate-700 font-medium">Journal</a>
          <button onClick={onSearch} className="w-full text-left text-slate-700 font-medium flex items-center">
            <Search className="w-4 h-4 mr-2" /> Ask AI
          </button>
        </div>
      )}
    </nav>
  );
};

const Hero: React.FC = () => (
  <div className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
    {/* Background Image with Overlay */}
    <div className="absolute inset-0 w-full h-full z-0">
      <img
        // Image: Modern Dental Office Interior (Updated for reliability)
        src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2000"
        alt="Modern dental clinic"
        className="w-full h-full object-cover"
      />
      {/* Reduced overlay opacity to ensure image visibility */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-medical-50/50 via-paper/80 to-paper"></div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
      <Badge type="accent">Evidence-Based Dentistry</Badge>
      <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-slate-900 tracking-tight leading-tight">
        Your Trusted Guide to <br className="hidden md:block" />
        <span className="text-medical-800 relative">
          Lifelong Oral Health
          {/* Decorative underline */}
          <svg className="absolute w-full h-3 -bottom-1 left-0 text-medical-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
            <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
          </svg>
        </span>
      </h1>
      <p className="mt-8 max-w-2xl mx-auto text-xl text-slate-600 leading-relaxed font-light">
        We believe an informed patient is a healthier patient. Explore our comprehensive library of treatment guides, research-backed articles, and expert insights.
      </p>
      <div className="mt-10 flex justify-center gap-4">
        <a href="#treatments" className="px-8 py-3 bg-medical-800 text-white rounded font-medium shadow-lg shadow-medical-500/20 hover:bg-medical-900 hover:-translate-y-0.5 transition-all duration-200">
          Explore Treatments
        </a>
        <a href="#blog" className="px-8 py-3 bg-white text-medical-800 border border-medical-200 rounded font-medium hover:bg-medical-50 transition-colors">
          Read the Journal
        </a>
      </div>
    </div>
  </div>
);

const Footer: React.FC = () => (
  <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2">
        <span className="font-serif font-bold text-2xl text-white tracking-tight">Lumina Dental</span>
        <p className="mt-4 text-slate-400 max-w-sm leading-relaxed">
          Dedicated to providing authoritative, evidence-based dental education and world-class patient care.
        </p>
        <div className="mt-8 flex space-x-4">
          {/* Social placeholders */}
          <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-medical-700 transition-colors cursor-pointer">
            <span className="font-bold text-sm">In</span>
          </div>
          <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-medical-700 transition-colors cursor-pointer">
            <span className="font-bold text-sm">Tw</span>
          </div>
        </div>
      </div>
      <div>
        <h4 className="text-white font-bold mb-6">Patient Resources</h4>
        <ul className="space-y-3 text-sm">
          <li><a href="#" className="hover:text-medical-400 transition-colors">Treatment Guides</a></li>
          <li><a href="#" className="hover:text-medical-400 transition-colors">Insurance & Financing</a></li>
          <li><a href="#" className="hover:text-medical-400 transition-colors">Post-Op Instructions</a></li>
          <li><a href="#" className="hover:text-medical-400 transition-colors">New Patient Forms</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-bold mb-6">Contact</h4>
        <ul className="space-y-3 text-sm">
          <li>Plot 102, 17th Cross, HSR Layout</li>
          <li>Sector 4, Bangalore, KA 560102</li>
          <li className="pt-2"><a href="tel:+919876543210" className="text-white hover:text-medical-400 font-medium">+91 98765 43210</a></li>
          <li><a href="mailto:care@luminadental.in" className="hover:text-medical-400">care@luminadental.in</a></li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-800 text-xs text-slate-500 flex justify-between">
      <p>&copy; 2024 Lumina Dental. All rights reserved.</p>
      <div className="space-x-4">
        <a href="#" className="hover:text-white">Privacy Policy</a>
        <a href="#" className="hover:text-white">Terms of Service</a>
      </div>
    </div>
  </footer>
);

// --- Main App Component ---

const CATEGORIES = ['All', 'Implants', 'Braces', 'Kids', 'RCT', 'Veneers'];

const App: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);
  const [contentSearch, setContentSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter logic for the detailed blog/article search
  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(contentSearch.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(contentSearch.toLowerCase());
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // If viewing an article, show the Article Page
  if (activeArticle) {
    return (
      <>
        <Header onSearch={() => { }} />
        <Article post={activeArticle} onBack={() => setActiveArticle(null)} />
        <Footer />
      </>
    );
  }

  // Otherwise, show the Home Page
  return (
    <div className="min-h-screen bg-paper font-sans">
      <Header onSearch={() => document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' })} />

      <main>
        <Hero />

        {/* Treatment Hub */}
        <Section id="treatments" className="bg-white rounded-3xl shadow-sm border border-slate-100 my-12">
          <SectionHeading
            title="Comprehensive Treatment Guides"
            subtitle="Deep dives into modern dental procedures, what to expect, and recovery timelines."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TREATMENTS.map((t) => (
              <div key={t.id} className="group p-6 rounded-xl border border-slate-200 hover:border-medical-300 hover:shadow-lg transition-all duration-300 cursor-pointer bg-white">
                <div className="w-12 h-12 bg-medical-50 rounded-lg flex items-center justify-center text-medical-600 mb-4 group-hover:bg-medical-600 group-hover:text-white transition-colors">
                  {t.icon === 'implant' && <ShieldCheck className="w-6 h-6" />}
                  {t.icon === 'aligner' && <Star className="w-6 h-6" />}
                  {t.icon === 'root' && <Activity className="w-6 h-6" />}
                  {t.icon === 'veneer' && <Sparkles className="w-6 h-6" />}
                </div>
                <h3 className="font-serif font-bold text-lg text-slate-900 mb-2 group-hover:text-medical-700">{t.title}</h3>
                <p className="text-sm text-slate-500 mb-4 leading-relaxed">{t.description}</p>
                <div className="flex items-center justify-between text-xs font-medium text-slate-400 uppercase tracking-wide">
                  <span>{t.readTime}</span>
                  <span className="flex items-center text-medical-600 group-hover:translate-x-1 transition-transform">
                    Read Guide <ChevronRight className="w-3 h-3 ml-1" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Editorial / Blog Section */}
        <Section id="blog">
          <SectionHeading title="Patient Resource Center" subtitle="Expert perspectives on oral health trends and preventative care." />

          {/* Search & Categories */}
          <div className="mb-12 space-y-6">
            <div className="relative max-w-2xl mx-auto">
              <input
                type="text"
                placeholder="Search articles, guides, and treatments..."
                value={contentSearch}
                onChange={(e) => setContentSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-full border border-slate-200 shadow-sm focus:ring-2 focus:ring-medical-500 focus:border-transparent transition-all outline-none text-slate-600 placeholder-slate-400"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            </div>

            <div className="flex flex-wrapjustify-center gap-2 justify-center">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeCategory === cat
                    ? 'bg-medical-600 text-white shadow-md transform scale-105'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-medical-300 hover:text-medical-600'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => (
                <article key={post.id} className="flex flex-col group cursor-pointer bg-white rounded-2xl p-4 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300" onClick={() => setActiveArticle(post)}>
                  <div className="aspect-[3/2] overflow-hidden rounded-xl mb-4 bg-slate-100 relative">
                    <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-medical-800 uppercase tracking-wider shadow-sm">
                      {post.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 mb-3 text-xs text-slate-500 font-medium">
                    <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {post.readTime}</span>
                    <span className="flex items-center"><Calendar className="w-3 h-3 mr-1" /> Updated: {post.updatedDate}</span>
                  </div>

                  <h3 className="font-serif font-bold text-xl text-slate-900 mb-2 group-hover:text-medical-700 transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-4 flex-grow text-sm line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center mt-auto pt-4 border-t border-slate-100/50">
                    <img src={post.authorImageUrl} alt={post.author} className="w-8 h-8 rounded-full mr-3 object-cover ring-2 ring-white shadow-sm" />
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-slate-900">{post.author}</span>
                      <span className="text-[10px] text-slate-500 uppercase tracking-wide">Reviewed by {post.reviewedBy}</span>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                <p>No articles found for your search.</p>
                <button onClick={() => { setActiveCategory('All'); setContentSearch(''); }} className="mt-2 text-medical-600 font-medium hover:underline">Clear Filters</button>
              </div>
            )}
          </div>
        </Section>

        {/* Mid-Page Call to Action */}
        <div className="bg-medical-900 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div>
              <h2 className="text-3xl font-serif font-bold text-white mb-2">Ready to transform your smile?</h2>
              <p className="text-medical-200 text-lg">Schedule your comprehensive consultation today.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 bg-white text-medical-900 rounded-full font-bold hover:bg-medical-50 transition-colors shadow-lg">
                Book Consultation
              </button>
              <button className="px-8 py-3 bg-green-500 text-white rounded-full font-bold hover:bg-green-600 transition-colors shadow-lg flex items-center justify-center">
                <MessageCircle className="w-5 h-5 mr-2" /> WhatsApp Us
              </button>
            </div>
          </div>
        </div>

        {/* Doctor Authority */}
        <Section id="about" className="bg-medical-900 text-white rounded-3xl overflow-hidden my-12 relative isolate">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="p-8 lg:p-16">
              <div className="inline-block px-3 py-1 border border-medical-700 rounded-full text-xs tracking-wider uppercase mb-6 text-medical-200">
                Medical Director
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Dr. Sarah Mitchell, DDS, MS</h2>
              <p className="text-medical-100 text-lg leading-relaxed mb-8 font-light">
                "My philosophy is simple: empower patients with knowledge. When you understand your treatment, anxiety disappears and better health outcomes follow."
              </p>

              <div className="grid grid-cols-2 gap-8 mb-10">
                <div>
                  <span className="block text-3xl font-bold text-white mb-1">15+</span>
                  <span className="text-sm text-medical-300">Years Experience</span>
                </div>
                <div>
                  <span className="block text-3xl font-bold text-white mb-1">Top 1%</span>
                  <span className="text-sm text-medical-300">Invisalign Provider</span>
                </div>
              </div>

              <div className="flex gap-4">
                <Award className="text-medical-400 w-8 h-8" />
                <Award className="text-medical-400 w-8 h-8" />
                <Award className="text-medical-400 w-8 h-8" />
              </div>
            </div>
            <div className="h-full min-h-[400px] relative overflow-hidden rounded-r-3xl">
              <img
                // Image: Professional Indian Female Doctor (AI Generated)
                src="/doctor.png"
                className="absolute inset-0 w-full h-full object-cover"
                alt="Dr. Sarah Mitchell"
              />
            </div>
          </div>
        </Section>

        {/* FAQ Section */}
        <Section id="faq" className="max-w-4xl">
          <SectionHeading title="Common Questions" centered />
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <details key={idx} className="group bg-white rounded-lg border border-slate-200 open:border-medical-200 open:ring-1 open:ring-medical-100 transition-all">
                <summary className="flex cursor-pointer items-center justify-between p-6 font-medium text-slate-900">
                  <span className="font-serif text-lg">{faq.question}</span>
                  <span className="ml-4 flex-shrink-0 transition group-open:rotate-45">
                    <X className="w-5 h-5 text-slate-400" />
                  </span>
                </summary>
                <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </Section>

        {/* Soft Conversion CTA */}
        <Section className="text-center pb-32">
          <div className="bg-medical-50 rounded-2xl p-12 border border-medical-100">
            <h2 className="font-serif text-3xl font-bold text-slate-900 mb-4">Still have questions?</h2>
            <p className="text-slate-600 mb-8 max-w-xl mx-auto">
              Our patient care coordinators are available to discuss your specific needs before you commit to an appointment.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-medical-800 text-white px-8 py-3 rounded font-medium hover:bg-medical-900 transition-colors">
                Book a Consultation
              </button>
              <a href="#treatments" className="bg-white text-medical-800 border border-medical-200 px-8 py-3 rounded font-medium hover:bg-white transition-colors flex items-center justify-center">
                <BookOpen className="w-4 h-4 mr-2" /> Read Patient Guides
              </a>
            </div>
          </div>
        </Section>

      </main>

      <Footer />

      {/* Sticky Floating CTA */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 rounded-full shadow-lg shadow-green-500/30 flex items-center justify-center text-white hover:scale-110 transition-transform duration-200"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-8 h-8" />
        </a>
        <button
          className="px-6 py-3 bg-medical-800 text-white rounded-full font-bold shadow-lg shadow-medical-800/30 hover:-translate-y-1 transition-all duration-200 flex items-center"
        >
          <Calendar className="w-4 h-4 mr-2" /> Book Now
        </button>
      </div>

    </div>
  );
};

export default App;