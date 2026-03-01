import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-slate-900/60 backdrop-blur-sm border-t border-slate-800/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand font-bold tracking-widest uppercase text-sm">Success Stories</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mt-2 mb-4">MEMBER REVIEWS</h2>
          <div className="w-24 h-1 bg-brand mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-slate-800/80 backdrop-blur-md p-8 border border-slate-700 relative rounded-sm shadow-xl">
              <Quote className="absolute top-6 right-6 w-10 h-10 text-slate-700 fill-current" />
              
              <div className="flex space-x-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-brand fill-current" />
                ))}
              </div>
              
              <p className="text-slate-300 italic mb-6 leading-relaxed">"{t.comment}"</p>
              
              <div className="flex items-center">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full mr-4 border-2 border-slate-600" />
                <div>
                  <h4 className="text-white font-bold font-heading uppercase">{t.name}</h4>
                  <span className="text-xs text-slate-500">Member</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;