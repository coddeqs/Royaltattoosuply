import React, { useState, useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

export const CookieBanner: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem('royal_cookie_consent');
      if (!consent) setShow(true);
    } catch {}
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem('royal_cookie_consent', 'true');
    } catch {}
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-6 sm:max-w-md z-40 p-4 rounded-2xl bg-[#11131e]/95 border border-[#c59b27]/30 backdrop-blur-md shadow-2xl text-xs text-zinc-300 space-y-3 animate-in slide-in-from-bottom duration-300">
      <div className="flex items-start gap-2.5">
        <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold text-white font-['Cinzel'] tracking-wide">
            Privacidade & Segurança
          </div>
          <p className="text-[11px] text-zinc-400 leading-snug">
            Utilizamos cookies para aprimorar sua experiência de navegação e garantir a integridade dos seus pedidos.
          </p>
        </div>
        <button onClick={() => setShow(false)} className="text-zinc-500 hover:text-white p-0.5">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center justify-end gap-2 pt-1">
        <button
          onClick={handleAccept}
          className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#c59b27] to-[#d4af37] text-black font-bold text-xs uppercase tracking-wider shadow-md shadow-amber-500/10"
        >
          Aceitar e Continuar
        </button>
      </div>
    </div>
  );
};
