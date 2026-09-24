import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { HomePageConfig } from '../types';

interface WhatsAppFloatProps {
  homeConfig: HomePageConfig;
}

export const WhatsAppFloat: React.FC<WhatsAppFloatProps> = ({ homeConfig }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [userMsg, setUserMsg] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const textToSend = userMsg.trim() || 'Olá! Gostaria de tirar dúvidas sobre produtos da Royal Tattoo Supply.';
    const url = `https://wa.me/${homeConfig.whatsappNumber}?text=${encodeURIComponent(textToSend)}`;
    window.open(url, '_blank');
    setIsOpen(false);
    setUserMsg('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Quick Chat Popup */}
      {isOpen && (
        <div className="mb-3 w-80 bg-[#11131e] border border-[#c59b27]/30 rounded-2xl shadow-2xl p-4 text-xs animate-in slide-in-from-bottom duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full p-0.5 bg-gradient-to-tr from-[#8c6d15] to-[#f5d77f]">
                <img src="/royal_logo.png" alt="Royal" className="w-full h-full rounded-full object-cover" />
              </div>
              <div>
                <div className="font-bold text-white font-['Cinzel']">Royal Tattoo Supply</div>
                <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Atendimento Online Brasília
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-zinc-500 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="py-3 text-zinc-300 space-y-1.5">
            <p className="bg-zinc-900/90 p-2.5 rounded-xl border border-zinc-800/80 text-[11px] leading-relaxed">
              👋 Olá! Precisa de tintas, agulhas, cartuchos ou deseja alugar uma bancada no Liberty Mall? Mande sua mensagem!
            </p>
          </div>

          <form onSubmit={handleSend} className="flex gap-2">
            <input
              type="text"
              placeholder="Digite sua dúvida..."
              value={userMsg}
              onChange={(e) => setUserMsg(e.target.value)}
              className="flex-1 bg-[#161826] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-900/40 hover:scale-105 active:scale-95 transition-all duration-200 border border-emerald-400/30"
        title="Falar no WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-amber-400 border-2 border-[#090a0f] rounded-full"></span>
      </button>
    </div>
  );
};
