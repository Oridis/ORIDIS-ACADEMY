
import React from 'react';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 italic">Témoignages</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
            Ils ont transformé leur <span className="text-blue-600">avenir</span> avec nous
          </h3>
          <p className="text-lg text-slate-600">
            Découvrez les retours d'expérience de nos anciens étudiants qui ont franchi le pas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 group flex flex-col"
            >
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={i < testimonial.rating ? "text-amber-400 fill-amber-400" : "text-slate-200 fill-slate-200"} 
                  />
                ))}
              </div>

              <div className="relative mb-8 flex-grow">
                <Quote className="absolute -top-4 -left-4 text-blue-600/10 w-12 h-12 -z-0" />
                <p className="text-slate-600 italic leading-relaxed relative z-10">
                  "{testimonial.content}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full border-2 border-white shadow-md group-hover:scale-110 transition-transform"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-bold text-slate-900 leading-none mb-1">{testimonial.name}</h4>
                  <p className="text-xs text-blue-600 font-medium">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Decorative Stat/Badge */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
           <img src="https://upload.wikimedia.org/wikipedia/commons/b/b9/Google_Reviews_logo.svg" alt="Google Reviews" className="h-8 md:h-10" />
           <div className="flex items-center gap-2">
             <span className="text-2xl font-bold text-slate-900">4.9/5</span>
             <span className="text-slate-500 text-sm font-medium">Sur Trustpilot</span>
           </div>
           <div className="h-10 w-px bg-slate-300 hidden md:block"></div>
           <div className="text-center">
             <span className="block text-2xl font-bold text-slate-900">98%</span>
             <span className="text-slate-500 text-sm font-medium">Taux de réussite</span>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
