import React from 'react';
import { SCHEDULE } from '../constants';
import { ChevronRight } from 'lucide-react';

const Timetable: React.FC = () => {
  return (
    <section id="schedule" className="py-16 md:py-20 bg-slate-900/60 backdrop-blur-md border-t border-slate-800/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-brand font-bold tracking-widest uppercase text-sm">Plan Your Week</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mt-2 mb-4">CLASS SCHEDULE</h2>
          <div className="w-24 h-1 bg-brand mx-auto"></div>
        </div>

        <div className="relative">
          {/* Mobile Scroll Hint */}
          <div className="md:hidden flex items-center justify-end mb-2 text-slate-400 text-xs animate-pulse">
            <span>Scroll for more</span>
            <ChevronRight className="w-4 h-4 ml-1" />
          </div>

          <div className="overflow-x-auto pb-4 custom-scrollbar rounded-sm shadow-2xl bg-slate-800/60 border border-slate-700">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-slate-800/90 text-white border-b-2 border-brand">
                  <th className="p-4 font-heading text-lg font-bold sticky left-0 bg-slate-800 z-10 shadow-[2px_0_5px_rgba(0,0,0,0.3)]">Time</th>
                  <th className="p-4 font-heading text-lg font-bold">Monday</th>
                  <th className="p-4 font-heading text-lg font-bold">Tuesday</th>
                  <th className="p-4 font-heading text-lg font-bold">Wednesday</th>
                  <th className="p-4 font-heading text-lg font-bold">Thursday</th>
                  <th className="p-4 font-heading text-lg font-bold">Friday</th>
                  <th className="p-4 font-heading text-lg font-bold">Saturday</th>
                </tr>
              </thead>
              <tbody>
                {SCHEDULE.map((row, index) => (
                  <tr key={index} className="border-b border-slate-700 hover:bg-brand/10 transition-colors">
                    <td className="p-4 text-brand font-bold whitespace-nowrap sticky left-0 bg-slate-800/95 z-10 shadow-[2px_0_5px_rgba(0,0,0,0.3)] border-r border-slate-700">{row.time}</td>
                    <td className="p-4 text-slate-300 whitespace-nowrap">{row.monday || '-'}</td>
                    <td className="p-4 text-slate-300 whitespace-nowrap">{row.tuesday || '-'}</td>
                    <td className="p-4 text-slate-300 whitespace-nowrap">{row.wednesday || '-'}</td>
                    <td className="p-4 text-slate-300 whitespace-nowrap">{row.thursday || '-'}</td>
                    <td className="p-4 text-slate-300 whitespace-nowrap">{row.friday || '-'}</td>
                    <td className="p-4 text-slate-300 whitespace-nowrap">{row.saturday || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timetable;