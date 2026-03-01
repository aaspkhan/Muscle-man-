import React from 'react';
import { Dumbbell, Instagram, Twitter, Facebook } from 'lucide-react';
import { GYM_DETAILS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8 relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-brand p-1.5 rounded-sm">
                <Dumbbell className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-bold text-xl text-white tracking-wide">MUSCLE MAN</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              The premier fitness destination in Neyveli. We are dedicated to helping you achieve your physical best through expert guidance and state-of-the-art facilities.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-brand transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-brand transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-brand transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#hero" className="text-slate-500 hover:text-brand text-sm transition-colors">Home</a></li>
              <li><a href="#programs" className="text-slate-500 hover:text-brand text-sm transition-colors">Programs</a></li>
              <li><a href="#trainers" className="text-slate-500 hover:text-brand text-sm transition-colors">Trainers</a></li>
              <li><a href="#pricing" className="text-slate-500 hover:text-brand text-sm transition-colors">Membership</a></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Programs</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-500 hover:text-brand text-sm transition-colors">Bodybuilding</a></li>
              <li><a href="#" className="text-slate-500 hover:text-brand text-sm transition-colors">Weight Loss</a></li>
              <li><a href="#" className="text-slate-500 hover:text-brand text-sm transition-colors">Cardio</a></li>
              <li><a href="#" className="text-slate-500 hover:text-brand text-sm transition-colors">CrossFit</a></li>
            </ul>
          </div>

          {/* Map (Visual only for brochure) */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Find Us</h4>
            <a 
              href={GYM_DETAILS.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full h-32 bg-slate-900 rounded-sm relative overflow-hidden group cursor-pointer border border-slate-800"
            >
              <img 
                src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?q=80&w=1000&auto=format&fit=crop" 
                alt="Map Preview" 
                className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                 <span className="bg-black/70 text-white text-xs px-3 py-1 font-bold uppercase rounded-sm border border-brand">Open Google Maps</span>
              </div>
            </a>
            <p className="text-slate-500 text-xs mt-4">
              {GYM_DETAILS.address}
            </p>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-600 text-sm">© 2026 Muscle Man Fitness. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-slate-600 hover:text-white text-sm">Privacy Policy</a>
            <a href="#" className="text-slate-600 hover:text-white text-sm">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;