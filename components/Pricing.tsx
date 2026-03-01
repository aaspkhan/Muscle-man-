import React from 'react';
import { PRICING } from '../constants';
import { Check, Star } from 'lucide-react';

const Pricing: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="pricing" className="py-20 bg-slate-900/70 backdrop-blur-sm border-t border-slate-800/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand font-bold tracking-widest uppercase text-sm">Invest In Yourself</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mt-2 mb-4">MEMBERSHIP PLANS</h2>
          <div className="w-24 h-1 bg-brand mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {PRICING.map((plan) => (
            <div 
              key={plan.id} 
              className={`relative bg-slate-800/80 backdrop-blur-md border ${plan.recommended ? 'border-brand transform md:-translate-y-4 shadow-[0_0_30px_rgba(249,115,22,0.15)]' : 'border-slate-700'} p-8 rounded-sm flex flex-col transition-all hover:bg-slate-800`}
            >
              {plan.recommended && (
                <div className="absolute top-0 right-0 bg-brand text-white text-xs font-bold px-3 py-1 uppercase">
                  Best Value
                </div>
              )}
              
              <h3 className="text-xl font-heading font-bold text-white uppercase tracking-wider mb-4">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-brand">{plan.price}</span>
                <span className="text-slate-500 text-sm ml-1">/ net</span>
              </div>
              
              <div className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start">
                    <Check className="w-5 h-5 text-brand mr-3 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              
              <button 
                onClick={scrollToContact}
                className={`w-full py-3 px-6 font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  plan.recommended 
                    ? 'bg-brand text-white hover:bg-brand-dark' 
                    : 'bg-transparent border border-slate-500 text-white hover:border-brand hover:text-brand'
                }`}
              >
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;