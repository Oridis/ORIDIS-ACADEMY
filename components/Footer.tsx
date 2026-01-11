
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Linkedin, Mail, MapPin, Phone, Lock } from 'lucide-react';
import { CONTACT_PHONE } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                O
              </div>
              <span className="font-bold text-2xl text-white tracking-tight">
                ORIDIS<span className="text-blue-600">ACADEMY</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Le centre de formation leader pour acquérir les compétences numériques et techniques les plus recherchées du marché.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Liens Rapides</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="hover:text-blue-500 transition-colors">Accueil</Link></li>
              <li><a href="#formations" className="hover:text-blue-500 transition-colors">Nos Formations</a></li>
              <li><a href="#about" className="hover:text-blue-500 transition-colors">À propos</a></li>
              <li><Link to="/admin" className="flex items-center gap-2 hover:text-blue-500 transition-colors">
                <Lock size={14} /> Administration
              </Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-blue-600" />
                <span>+225 {CONTACT_PHONE}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-blue-600" />
                <span>contact@oridisacademy.com</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={20} className="text-blue-600" />
                <span>Abidjan, Côte d'Ivoire</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-sm mb-4">Recevez nos dernières offres et actualités.</p>
            <form className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button className="bg-blue-600 text-white rounded-xl py-3 font-bold hover:bg-blue-700 transition-all">
                S'abonner
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} ORIDIS ACADEMY. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
