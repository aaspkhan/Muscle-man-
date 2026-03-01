import React, { useState } from 'react';
import { TRAINERS } from '../constants';
import { Instagram, Twitter, Facebook } from 'lucide-react';

const TrainerCard: React.FC<{ trainer: typeof TRAINERS[0] }> = ({ trainer }) => {
  const [imgSrc, setImgSrc] = useState(trainer.image);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      // Fallback to a high-quality fitness portrait if local image fails
      setImgSrc("https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop");
    }
  };

  return (
    <div className="group bg-slate-800/80 rounded-sm overflow-hidden border border-slate-700 hover:border-brand/50 transition-colors shadow-xl">
      <div className="h-96 overflow-hidden relative">
        <img 
          src={imgSrc} 
          alt={trainer.name} 
          onError={handleError}
          className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80"></div>
        
        {/* Social Icons Overlay */}
        <div className="absolute bottom-4 left-0 w-full flex justify-center space-x-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
          <a href="#" className="p-2 bg-brand text-white rounded-full hover:bg-white hover:text-brand transition-colors"><Instagram className="w-4 h-4" /></a>
          <a href="#" className="p-2 bg-brand text-white rounded-full hover:bg-white hover:text-brand transition-colors"><Twitter className="w-4 h-4" /></a>
          <a href="#" className="p-2 bg-brand text-white rounded-full hover:bg-white hover:text-brand transition-colors"><Facebook className="w-4 h-4" /></a>
        </div>
      </div>
      <div className="p-6 text-center relative">
         <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 px-4 py-1 border border-slate-700 rounded-full">
            <span className="text-brand text-xs font-bold uppercase tracking-wider">{trainer.specialty}</span>
         </div>
         <h3 className="text-2xl font-heading font-bold text-white mb-2">{trainer.name}</h3>
         <p className="text-slate-400 text-sm leading-relaxed">{trainer.bio}</p>
      </div>
    </div>
  );
};

const Trainers: React.FC = () => {
  return (
    <section id="trainers" className="py-20 bg-slate-900/70 backdrop-blur-sm border-t border-slate-800/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand font-bold tracking-widest uppercase text-sm">Expert Coaching</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mt-2 mb-4">MEET THE TEAM</h2>
          <div className="w-24 h-1 bg-brand mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {TRAINERS.map((trainer) => (
            <TrainerCard key={trainer.id} trainer={trainer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;