
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { CONTACT_PHONE } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-effect shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              O
            </div>
            <span className={`font-bold text-2xl tracking-tight ${scrolled ? 'text-slate-900' : 'text-slate-900 md:text-white'}`}>
              ORIDIS<span className="text-blue-600">ACADEMY</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className={`hover:text-blue-600 transition-colors font-medium ${scrolled ? 'text-slate-700' : 'text-white'}`}>Accueil</a>
            <a href="#formations" className={`hover:text-blue-600 transition-colors font-medium ${scrolled ? 'text-slate-700' : 'text-white'}`}>Formations</a>
            <a href="#about" className={`hover:text-blue-600 transition-colors font-medium ${scrolled ? 'text-slate-700' : 'text-white'}`}>À Propos</a>
            <a href={`tel:${CONTACT_PHONE}`} className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 transition-all shadow-md hover:shadow-lg flex items-center gap-2">
              <Phone size={18} />
              {CONTACT_PHONE}
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className={`md:hidden p-2 rounded-md transition-colors ${scrolled ? 'text-slate-900' : 'text-slate-900 md:text-white'}`}
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu with animate-in fade-out duration-200 classes */}
      <div 
        className={`md:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-2xl p-6 flex flex-col gap-6 
          ${isOpen 
            ? 'animate-in fade-in duration-200 visible pointer-events-auto' 
            : 'animate-in fade-out duration-200 invisible pointer-events-none'
          }`}
      >
        <a href="#home" onClick={() => setIsOpen(false)} className="text-xl font-semibold text-slate-800 hover:text-blue-600 transition-colors">Accueil</a>
        <a href="#formations" onClick={() => setIsOpen(false)} className="text-xl font-semibold text-slate-800 hover:text-blue-600 transition-colors">Formations</a>
        <a href="#about" onClick={() => setIsOpen(false)} className="text-xl font-semibold text-slate-800 hover:text-blue-600 transition-colors">À Propos</a>
        <a href={`tel:${CONTACT_PHONE}`} className="bg-blue-600 text-white p-4 rounded-xl flex items-center justify-center gap-3 font-bold text-lg hover:bg-blue-700 transition-all shadow-lg">
          <Phone />
          Nous contacter
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
