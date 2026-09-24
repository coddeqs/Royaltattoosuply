import React from 'react';
import { ShieldCheck, Truck, Sparkles, MessageCircle, ChevronDown, CheckCircle2 } from 'lucide-react';
import { HomePageConfig } from '../types';

interface HeroBannerProps {
  homeConfig: HomePageConfig;
  onExploreClick: () => void;
  onCoworkingClick: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  homeConfig,
  onExploreClick,
  onCoworkingClick,
}) => {
  return (
    <section className="relative min-h-[580px] lg:min-h-[660px] flex items-center justify-center overflow-hidden border-b border-[#c59b27]/20">
      {/* Background Image from Wix with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero_tattoo_bg.jpg"
          alt="Royal Tattoo Studio Ambience"
          className="w-full h-full object-cover object-center scale-105 transform filter brightness-45 contrast-125"
        />
        {/* Multilayered Atmospheric Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-[#090a0f]/75 to-[#090a0f]/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#090a0f_90%)]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-[#c59b27]/10 rounded-full blur-[120px] pointer-events-none" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 text-center flex flex-col items-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161822]/90 border border-[#c59b27]/40 shadow-lg shadow-amber-500/10 mb-6 backdrop-blur-md animate-in fade-in duration-700">
          <Sparkles className="w-3.5 h-3.5 text-[#f5d77f]" />
          <span className="text-[11px] sm:text-xs font-mono tracking-widest text-[#f5d77f] uppercase font-semibold">
            {homeConfig.heroBadge}
          </span>
        </div>

        {/* Title */}
        <h1 className="font-['Cinzel'] text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white max-w-4xl leading-[1.15] mb-5 drop-shadow-2xl">
          EQUIPAMENTOS DE ELITE PARA{' '}
          <span className="gold-gradient-text drop-shadow-[0_4px_24px_rgba(212,175,55,0.4)]">
            TATUAGEM & PIERCING
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-zinc-300 text-sm sm:text-base lg:text-lg max-w-2xl font-light leading-relaxed mb-8 text-zinc-300/90">
          {homeConfig.heroSubtitle}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 w-full max-w-md sm:max-w-none">
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#c59b27] via-[#d4af37] to-[#e4c055] text-black font-bold text-sm uppercase tracking-wider shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-95 transition-all duration-200"
          >
            {homeConfig.heroButtonText}
          </button>

          <a
            href={`https://wa.me/${homeConfig.whatsappNumber}?text=${encodeURIComponent('Olá! Gostaria de fazer um pedido na Royal Tattoo Supply.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-zinc-100 font-semibold text-sm border border-zinc-700 hover:border-amber-400/50 flex items-center justify-center gap-2 transition-all duration-200"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>Falar com Especialista</span>
          </a>

          <button
            onClick={onCoworkingClick}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-transparent hover:bg-amber-500/10 text-amber-300 font-medium text-sm border border-amber-500/30 hover:border-amber-400 transition-all duration-200"
          >
            Espaço Coworking & Bancadas
          </button>
        </div>

        {/* Key Points Grid */}
        <div className="mt-12 pt-8 border-t border-zinc-800/60 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-4xl text-left">
          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0f111a]/80 border border-zinc-800/80 backdrop-blur-sm">
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-zinc-100">Envio Express DF</div>
              <div className="text-[11px] text-zinc-400">Entrega rápida via motoboy ou retirada</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0f111a]/80 border border-zinc-800/80 backdrop-blur-sm">
            <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-zinc-100">100% Produtos Originais</div>
              <div className="text-[11px] text-zinc-400">Registro Anvisa e procedência garantida</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0f111a]/80 border border-zinc-800/80 backdrop-blur-sm">
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-zinc-100">Loja Física no Liberty Mall</div>
              <div className="text-[11px] text-zinc-400">Asa Norte, Brasília - Atendimento diário</div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Arrow */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-zinc-500 animate-bounce">
        <ChevronDown className="w-5 h-5" />
      </div>
    </section>
  );
};
