
import React from 'react';
import { ArrowRight, Star, ShieldCheck, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-[90vh] pt-32 pb-16 flex items-center overflow-hidden bg-slate-900">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 skew-x-12 transform translate-x-20"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[120px] animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-8 animate-in slide-in-from-left duration-700">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-medium">
              <Star size={16} fill="currentColor" />
              <span>N°1 de la formation tech en Côte d'Ivoire</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Devenez l'Expert de <span className="text-blue-500">Demain</span> dès Aujourd'hui.
            </h1>
            
            <p className="text-xl text-slate-400 max-w-xl leading-relaxed">
              Développez des compétences de pointe avec ORIDIS ACADEMY. Nos experts vous accompagnent vers la réussite professionnelle.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#formations" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-lg transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3">
                Voir nos formations
                <ArrowRight size={20} />
              </a>
              <a href="#about" className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-2xl font-bold text-lg transition-all flex items-center justify-center">
                Qui sommes-nous ?
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-bold text-blue-500">25+</span>
                <span className="text-sm text-slate-400 uppercase tracking-widest font-semibold">Formateurs</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-bold text-blue-500">1.2k+</span>
                <span className="text-sm text-slate-400 uppercase tracking-widest font-semibold">Étudiants</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-bold text-blue-500">95%</span>
                <span className="text-sm text-slate-400 uppercase tracking-widest font-semibold">Satisfaction</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative group">
            <div className="absolute inset-0 bg-blue-600 rounded-[2rem] rotate-3 blur-2xl opacity-20 transition-all group-hover:rotate-6"></div>
            <img 
              src="https://picsum.photos/seed/oridis/800/800" 
              alt="ORIDIS Academy Training" 
              className="relative rounded-[2.5rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 border-4 border-white/5"
              loading="lazy"
              decoding="async"
              width="800"
              height="800"
            />
            
            {/* Floating badges */}
            <div className="absolute -top-6 -right-6 glass-effect p-6 rounded-3xl shadow-2xl animate-float">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-xl text-green-600">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Diplôme Certifié</p>
                  <p className="text-xs text-slate-500">Reconnu par l'état</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-8 -left-8 glass-effect p-6 rounded-3xl shadow-2xl animate-float" style={{ animationDelay: '1.5s' }}>
              <div className="flex items-center gap-3">
                <div className="bg-amber-100 p-2 rounded-xl text-amber-600">
                  <Zap size={24} />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Formation Rapide</p>
                  <p className="text-xs text-slate-500">Accélérez votre carrière</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
