import React from 'react';
import { PROGRAMS } from '../constants';
import { Clock, Activity } from 'lucide-react';

const Programs: React.FC = () => {
  return (
    <section id="programs" className="py-16 md:py-20 bg-slate-900/60 backdrop-blur-sm border-t border-slate-800/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-brand font-bold tracking-widest uppercase text-sm">Our Classes</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mt-2 mb-4">TRAINING PROGRAMS</h2>
          <div className="w-24 h-1 bg-brand mx-auto"></div>
          <p className="text-slate-300 mt-6 max-w-2xl mx-auto text-sm md:text-base">
            Whether you want to build muscle, lose weight, or improve your general fitness, we have a program tailored just for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROGRAMS.map((program) => (
            <div key={program.id} className="group relative overflow-hidden bg-slate-800/80 rounded-sm hover:-translate-y-2 transition-transform duration-300 shadow-lg border border-slate-700/50">
              <div className="h-64 overflow-hidden relative">
                <div className="absolute top-4 left-4 z-10 bg-brand text-white text-xs font-bold px-3 py-1 uppercase shadow-md">
                  {program.intensity} Intensity
                </div>
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90"></div>
              </div>
              
              <div className="p-6 relative z-10 -mt-12">
                <h3 className="text-2xl font-heading font-bold text-white mb-2">{program.title}</h3>
                <div className="flex items-center space-x-4 text-sm text-slate-400 mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1 text-brand" />
                    {program.duration}
                  </div>
                  <div className="flex items-center">
                    <Activity className="w-4 h-4 mr-1 text-brand" />
                    Burn Fat
                  </div>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                  {program.description}
                </p>
                <button className="text-brand font-bold uppercase text-sm hover:text-white transition-colors flex items-center">
                  Learn More <span className="ml-1 text-lg">›</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;