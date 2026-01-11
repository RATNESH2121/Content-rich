import React, { useEffect } from 'react';
import { Clock, User, ArrowLeft, Share2, Bookmark } from 'lucide-react';
import { BlogPost } from '../types';

interface ArticleProps {
  post: BlogPost;
  onBack: () => void;
}

const Article: React.FC<ArticleProps> = ({ post, onBack }) => {
  
  // Simulate scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <article className="min-h-screen bg-paper pb-20">
      {/* Article Header */}
      <div className="bg-medical-900 text-white pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <button onClick={onBack} className="flex items-center text-medical-100 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Library
          </button>
          <div className="flex gap-3 mb-6">
            <span className="bg-medical-800 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase text-medical-100 border border-medical-700">
              {post.category}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
            {post.title}
          </h1>
          <div className="flex items-center justify-between border-t border-medical-800 pt-6 mt-8">
            <div className="flex items-center">
              <img src={post.authorImageUrl} alt={post.author} className="w-12 h-12 rounded-full border-2 border-medical-700 mr-4 object-cover" />
              <div>
                <p className="font-medium text-white">{post.author}</p>
                <p className="text-sm text-medical-200">{post.authorRole}</p>
              </div>
            </div>
            <div className="flex items-center text-medical-200 text-sm">
              <Clock className="w-4 h-4 mr-2" />
              {post.readTime}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Sidebar / Table of Contents */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Table of Contents</h3>
            <nav className="space-y-1 border-l-2 border-slate-100">
              <a href="#intro" className="block pl-4 py-2 text-sm text-medical-600 border-l-2 border-medical-500 -ml-0.5 font-medium">Introduction</a>
              <a href="#signs" className="block pl-4 py-2 text-sm text-slate-600 hover:text-medical-600 hover:border-l-2 hover:border-medical-300 -ml-0.5 transition-all">Signs & Symptoms</a>
              <a href="#process" className="block pl-4 py-2 text-sm text-slate-600 hover:text-medical-600 hover:border-l-2 hover:border-medical-300 -ml-0.5 transition-all">The Treatment Process</a>
              <a href="#recovery" className="block pl-4 py-2 text-sm text-slate-600 hover:text-medical-600 hover:border-l-2 hover:border-medical-300 -ml-0.5 transition-all">Recovery Timeline</a>
              <a href="#cost" className="block pl-4 py-2 text-sm text-slate-600 hover:text-medical-600 hover:border-l-2 hover:border-medical-300 -ml-0.5 transition-all">Cost & Insurance</a>
            </nav>

            <div className="mt-12 bg-white p-6 rounded-lg shadow-sm border border-slate-100">
              <h4 className="font-serif font-bold text-slate-900 mb-2">Need personal advice?</h4>
              <p className="text-sm text-slate-600 mb-4">Dr. Emily Chen is accepting new patients for consultations.</p>
              <button className="w-full bg-medical-800 text-white text-sm py-2 px-4 rounded hover:bg-medical-900 transition-colors">
                Book Consultation
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="col-span-1 lg:col-span-7">
          <div className="prose prose-lg prose-slate prose-headings:font-serif prose-headings:text-medical-900 prose-a:text-medical-600 max-w-none">
            <p className="lead text-xl text-slate-600 font-serif leading-relaxed italic mb-8 border-l-4 border-medical-200 pl-6">
              {post.excerpt}
            </p>
            
            <div id="intro">
              <p className="mb-6">
                Understanding your dental health is the first step towards a confident smile. In this comprehensive guide, we break down everything you need to know, supported by the latest clinical research and years of practice.
              </p>
            </div>

            <h2 id="signs">Signs & Symptoms</h2>
            <p className="mb-4">
              Dental issues often manifest in subtle ways before they become emergencies. Pay attention to:
            </p>
            <ul className="list-disc pl-5 space-y-2 mb-6 text-slate-700">
              <li>Sensitivity to hot or cold temperatures</li>
              <li>Persistent aching in the jaw or gums</li>
              <li>Discoloration or changes in enamel texture</li>
            </ul>

            <div className="bg-amber-50 border-l-4 border-amber-400 p-6 my-8 rounded-r-lg">
              <h4 className="text-amber-800 font-bold flex items-center mb-2">
                <span className="text-xl mr-2">⚠️</span> Important Warning
              </h4>
              <p className="text-amber-900 text-sm">
                If you experience sharp, sudden pain that wakes you up at night, this is often a sign of advanced infection. Please contact our emergency line immediately.
              </p>
            </div>

            <h2 id="process">The Treatment Process</h2>
            <p className="mb-6">
              Modern dentistry has evolved significantly. Treatments that were once feared are now routine and virtually painless thanks to advanced anesthesia and precision technology.
            </p>
            <img 
              // Image: Dental X-Ray / Exam
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800" 
              alt="Dental treatment in progress" 
              className="w-full h-auto object-cover rounded-lg shadow-md mb-8" 
            />
            
            <h2 id="recovery">Recovery Timeline</h2>
            <p>
              Recovery varies by patient, but following post-operative care instructions is crucial for optimal healing.
            </p>

            <div className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center">
               <div className="flex gap-2">
                 <button className="flex items-center text-slate-500 hover:text-medical-600 transition-colors">
                   <Share2 className="w-5 h-5 mr-2" /> Share
                 </button>
                 <button className="flex items-center text-slate-500 hover:text-medical-600 transition-colors ml-6">
                   <Bookmark className="w-5 h-5 mr-2" /> Save Guide
                 </button>
               </div>
            </div>
          </div>
        </div>

        {/* Right Rail / Additional Context (Desktop Only) */}
        <div className="hidden lg:block lg:col-span-2">
            {/* Can be used for references, related terms, etc. */}
        </div>
      </div>
    </article>
  );
};

export default Article;