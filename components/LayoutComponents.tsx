import React from 'react';

// Section Wrapper
export const Section: React.FC<{ children: React.ReactNode; className?: string; id?: string }> = ({ children, className = '', id }) => (
  <section id={id} className={`py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto ${className}`}>
    {children}
  </section>
);

// Editorial Headings
export const SectionHeading: React.FC<{ title: string; subtitle?: string; centered?: boolean }> = ({ title, subtitle, centered }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <h2 className="text-3xl md:text-4xl font-serif font-bold text-medical-900 mb-4 tracking-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="text-lg text-slate-600 max-w-2xl font-light leading-relaxed mx-auto">
        {subtitle}
      </p>
    )}
  </div>
);

// Badge for Authority
export const Badge: React.FC<{ children: React.ReactNode; type?: 'neutral' | 'accent' }> = ({ children, type = 'neutral' }) => {
  const styles = type === 'accent' 
    ? 'bg-medical-100 text-medical-800 border-medical-200' 
    : 'bg-slate-100 text-slate-700 border-slate-200';
    
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles}`}>
      {children}
    </span>
  );
};