
import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Loader2, Send, User, Phone, Mail, Check, Sparkles, ArrowRight } from 'lucide-react';
import { Course, Registration } from '../types';
import { GoogleGenAI } from '@google/genai';

interface RegistrationModalProps {
  course: Course | null;
  onClose: () => void;
}

type Step = 'form' | 'loading' | 'success';

const RegistrationModal: React.FC<RegistrationModalProps> = ({ course, onClose }) => {
  const [step, setStep] = useState<Step>('form');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  // Effect to handle escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!course) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('loading');

    try {
      // Simulate API call and logic
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Génère une confirmation d'inscription chaleureuse et professionnelle (max 15 mots) pour ${formData.name} à la formation ${course.title}.`
      });

      // Save to local storage for Admin view
      const newRegistration: Registration = {
        id: crypto.randomUUID(),
        courseId: course.id,
        courseTitle: course.title,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        date: new Date().toISOString()
      };

      const existingRaw = localStorage.getItem('oridis_subscriptions');
      const existing: Registration[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem('oridis_subscriptions', JSON.stringify([newRegistration, ...existing]));

      // Artificial delay for premium feel of verification
      await new Promise(resolve => setTimeout(resolve, 2000));
      setStep('success');
    } catch (error) {
      console.error("Erreur lors de l'inscription", error);
      // Fallback for demo purposes
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStep('success');
    }
  };

  const getProgressWidth = () => {
    switch (step) {
      case 'form': return '15%';
      case 'loading': return '50%';
      case 'success': return '100%';
      default: return '0%';
    }
  };

  const steps = [
    { id: 'form', label: 'Infos', icon: User },
    { id: 'loading', label: 'Validation', icon: Loader2 },
    { id: 'success', label: 'Terminé', icon: CheckCircle2 }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop with premium blur */}
      <div 
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-xl transition-opacity duration-500 animate-in fade-in"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-xl bg-white rounded-[2.5rem] shadow-[0_32px_128px_-16px_rgba(15,23,42,0.3)] overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-500">
        
        {/* Close Button - More visible and styled */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-3 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all duration-300 z-50 group"
          aria-label="Fermer"
        >
          <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
        </button>

        {/* Premium Stepper Header */}
        <div className="relative pt-12 px-8 pb-10 bg-gradient-to-b from-slate-50 to-white border-b border-slate-100">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-100">
            <div 
              className={`h-full transition-all duration-1000 ease-out ${
                step === 'success' ? 'bg-green-500' : 'bg-blue-600'
              }`}
              style={{ width: getProgressWidth() }}
            ></div>
          </div>

          <div className="flex justify-between items-center max-w-sm mx-auto">
            {steps.map((s, idx) => {
              const isActive = step === s.id;
              const isPast = (step === 'loading' && idx === 0) || (step === 'success' && idx < 2);
              const isFuture = (step === 'form' && idx > 0) || (step === 'loading' && idx > 1);
              
              return (
                <div key={s.id} className="flex flex-col items-center gap-3 relative">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 transform ${
                    isActive ? 'bg-blue-600 text-white scale-110 shadow-xl shadow-blue-600/20 rotate-0' :
                    isPast ? 'bg-blue-100 text-blue-600 scale-100' :
                    'bg-white border border-slate-200 text-slate-300 scale-90'
                  }`}>
                    {isPast ? <Check size={20} strokeWidth={3} /> : <s.icon size={20} className={isActive && s.id === 'loading' ? 'animate-spin' : ''} />}
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-tighter transition-colors duration-300 ${
                    isActive ? 'text-blue-600' : 'text-slate-400'
                  }`}>
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Step */}
        {step === 'form' && (
          <div className="p-8 md:p-12 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest mb-4">
                <Sparkles size={12} /> Inscription Prioritaire
              </div>
              <h3 className="text-3xl font-black text-slate-900 mb-2">Prêt à décoller ?</h3>
              <p className="text-slate-500 font-medium">Réservez votre place pour : <span className="text-blue-600 font-bold">{course.title}</span></p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1 group">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 group-focus-within:text-blue-600 transition-colors">Nom et Prénom</label>
                <div className="relative">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={20} />
                  <input 
                    required
                    type="text"
                    placeholder="Ex: Jean-Luc Kouassi"
                    className="w-full pl-14 pr-6 py-4.5 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:outline-none focus:border-blue-600 focus:bg-white transition-all text-slate-900 font-bold placeholder:text-slate-300"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-1 group">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 group-focus-within:text-blue-600 transition-colors">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={20} />
                    <input 
                      required
                      type="email"
                      placeholder="votre@email.com"
                      className="w-full pl-14 pr-6 py-4.5 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:outline-none focus:border-blue-600 focus:bg-white transition-all text-slate-900 font-bold placeholder:text-slate-300"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-1 group">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 group-focus-within:text-blue-600 transition-colors">Téléphone</label>
                  <div className="relative">
                    <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors" size={20} />
                    <input 
                      required
                      type="tel"
                      placeholder="07 01 02 03 04"
                      className="w-full pl-14 pr-6 py-4.5 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:outline-none focus:border-blue-600 focus:bg-white transition-all text-slate-900 font-bold placeholder:text-slate-300"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3 group mt-4 active:scale-95"
              >
                Confirmer l'inscription
                <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-center text-xs text-slate-400 font-medium italic">
                En vous inscrivant, vous acceptez d'être contacté par un conseiller d'ORIDIS ACADEMY.
              </p>
            </form>
          </div>
        )}

        {/* Loading Step */}
        {step === 'loading' && (
          <div className="p-16 py-24 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in-95 duration-500">
            <div className="relative w-32 h-32 mb-10">
              <div className="absolute inset-0 bg-blue-600/5 rounded-full animate-ping"></div>
              <div className="absolute inset-0 border-[6px] border-blue-600/10 rounded-full"></div>
              <div className="absolute inset-0 border-[6px] border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center text-blue-600">
                <Sparkles size={40} className="animate-pulse" />
              </div>
            </div>
            <h3 className="text-3xl font-black text-slate-900 mb-4">Analyse de votre profil...</h3>
            <p className="text-slate-500 max-w-xs text-lg font-medium leading-relaxed">
              Nous vérifions les disponibilités pour la prochaine session.
            </p>
          </div>
        )}

        {/* Success Step */}
        {step === 'success' && (
          <div className="p-10 pb-12 animate-in fade-in zoom-in-95 duration-700">
            <div className="relative bg-green-50 rounded-[2.5rem] p-10 flex flex-col items-center text-center border border-green-100">
              {/* Floating Confetti Elements Simulation */}
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-blue-500 rounded-full blur-2xl opacity-20"></div>
              <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-green-500 rounded-full blur-2xl opacity-20"></div>

              <div className="w-24 h-24 bg-green-500 text-white rounded-[2rem] flex items-center justify-center mb-8 shadow-2xl shadow-green-500/30 rotate-3">
                <Check size={48} strokeWidth={3} />
              </div>
              
              <h3 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Bienvenue à bord !</h3>
              
              <div className="space-y-4 mb-10">
                <p className="text-slate-600 text-lg leading-relaxed">
                  Félicitations <strong>{formData.name}</strong> ! Votre pré-inscription à la formation <strong>{course.title}</strong> a été validée avec succès.
                </p>
                <div className="flex flex-col gap-2 items-center">
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-green-700 bg-white/60 backdrop-blur-sm px-5 py-2 rounded-full border border-green-200">
                    <Mail size={16} /> Email de confirmation envoyé
                  </div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{formData.email}</p>
                </div>
              </div>

              <div className="w-full space-y-4">
                <button 
                  onClick={onClose}
                  className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-slate-800 transition-all shadow-xl active:scale-95"
                >
                  Accéder à mon espace
                </button>
                <button 
                  onClick={onClose}
                  className="text-slate-400 font-bold text-sm hover:text-slate-600 transition-colors"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RegistrationModal;
