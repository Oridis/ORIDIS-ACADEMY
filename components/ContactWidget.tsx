
import React, { useState } from 'react';
import { MessageCircle, Phone, Mail, X } from 'lucide-react';
import { CONTACT_PHONE } from '../constants';

const ContactWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[90] flex flex-col items-end gap-4">
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl p-6 border border-slate-100 flex flex-col gap-4 min-w-[280px] animate-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-bold text-slate-900">Besoin d'aide ?</h4>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600">
              <X size={20} />
            </button>
          </div>
          
          <a 
            href={`https://wa.me/225${CONTACT_PHONE}`} 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-4 rounded-xl bg-green-50 text-green-700 hover:bg-green-100 transition-colors"
          >
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
              <MessageCircle size={20} />
            </div>
            <div>
              <p className="text-sm font-bold">WhatsApp</p>
              <p className="text-xs opacity-80 italic">Réponse instantanée</p>
            </div>
          </a>

          <a 
            href={`tel:${CONTACT_PHONE}`}
            className="flex items-center gap-4 p-4 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
          >
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-sm font-bold">Appel Direct</p>
              <p className="text-xs opacity-80 italic">Lun-Sam : 8h - 18h</p>
            </div>
          </a>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all animate-bounce"
        style={{ animationDuration: '3s' }}
      >
        {isOpen ? <X size={32} /> : <MessageCircle size={32} />}
      </button>
    </div>
  );
};

export default ContactWidget;
