import React from 'react';
import { ArrowRight, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920&auto=format&fit=crop" 
          alt="Gym Interior" 
          className="w-full h-full object-cover animate-kenburns origin-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/70 to-slate-900/30 md:to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-16 md:pt-20">
        <div className="max-w-2xl">
          <div className="flex items-center space-x-2 text-brand mb-4 animate-fade-in-up">
            <Zap className="w-6 h-6 fill-current animate-pulse" />
            <span className="font-heading uppercase tracking-widest font-bold text-sm md:text-base">Unleash Your Potential</span>
          </div>
          
          <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
            BUILD YOUR <span className="text-brand">DREAM BODY</span> AT MUSCLE MAN FITNESS
          </h1>
          
          <p className="text-slate-300 text-base md:text-xl mb-8 md:mb-10 max-w-lg leading-relaxed drop-shadow-md">
            The #1 rated gym in Neyveli. Experience top-tier equipment, expert trainers, and a community that pushes you to be your best self.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#pricing"
              onClick={(e) => scrollToSection(e, 'pricing')}
              className="group bg-brand hover:bg-brand-dark text-white font-bold py-4 px-8 rounded-none transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-brand/50 cursor-pointer"
            >
              JOIN NOW
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="bg-transparent border-2 border-white hover:border-brand hover:text-brand text-white font-bold py-4 px-8 rounded-none transition-all duration-300 flex items-center justify-center backdrop-blur-sm cursor-pointer"
            >
              BOOK FREE TRIAL
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block z-20">
        <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-brand rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;