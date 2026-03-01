import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { GYM_DETAILS } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-16 md:py-20 bg-slate-900/70 backdrop-blur-sm border-t border-slate-800/50 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div>
            <span className="text-brand font-bold tracking-widest uppercase text-sm">Get In Touch</span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mt-2 mb-6">CONTACT US</h2>
            <p className="text-slate-300 mb-10 text-sm md:text-base">
              Ready to start your transformation? Visit us, call us, or fill out the form to book your free trial session today.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-slate-800/80 p-3 rounded-sm mr-4 text-brand border border-slate-700 shadow-md backdrop-blur-sm">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Location</h4>
                  <p className="text-slate-400 text-sm max-w-xs">{GYM_DETAILS.address}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-slate-800/80 p-3 rounded-sm mr-4 text-brand border border-slate-700 shadow-md backdrop-blur-sm">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Phone</h4>
                  <p className="text-slate-400 text-sm">{GYM_DETAILS.phone}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-slate-800/80 p-3 rounded-sm mr-4 text-brand border border-slate-700 shadow-md backdrop-blur-sm">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Email</h4>
                  <p className="text-slate-400 text-sm">{GYM_DETAILS.email}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-slate-800/80 p-3 rounded-sm mr-4 text-brand border border-slate-700 shadow-md backdrop-blur-sm">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Working Hours</h4>
                  <p className="text-slate-400 text-sm">Mon - Sat: 5:00 AM - 10:00 PM</p>
                  <p className="text-slate-400 text-sm">Sunday: 6:00 AM - 1:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-slate-900/80 backdrop-blur-md p-6 md:p-8 rounded-sm border border-slate-800 shadow-2xl">
            <h3 className="text-2xl font-heading font-bold text-white mb-6">BOOK A FREE TRIAL</h3>
            <form className="space-y-4 md:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Name</label>
                  <input type="text" className="w-full bg-slate-950/80 border border-slate-700 text-white px-4 py-3 focus:outline-none focus:border-brand transition-colors rounded-sm" placeholder="Your Name" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Phone</label>
                  <input type="tel" className="w-full bg-slate-950/80 border border-slate-700 text-white px-4 py-3 focus:outline-none focus:border-brand transition-colors rounded-sm" placeholder="Your Phone" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Email</label>
                <input type="email" className="w-full bg-slate-950/80 border border-slate-700 text-white px-4 py-3 focus:outline-none focus:border-brand transition-colors rounded-sm" placeholder="Your Email" />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Goal</label>
                <select className="w-full bg-slate-950/80 border border-slate-700 text-white px-4 py-3 focus:outline-none focus:border-brand transition-colors rounded-sm">
                  <option>Weight Loss</option>
                  <option>Muscle Gain</option>
                  <option>General Fitness</option>
                  <option>Personal Training</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Message</label>
                <textarea className="w-full bg-slate-950/80 border border-slate-700 text-white px-4 py-3 h-32 focus:outline-none focus:border-brand transition-colors resize-none rounded-sm" placeholder="Tell us about your fitness goals..."></textarea>
              </div>

              <button type="submit" className="w-full bg-brand hover:bg-brand-dark text-white font-bold py-4 uppercase tracking-widest transition-colors rounded-sm shadow-lg">
                Submit Request
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;