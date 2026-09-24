import React from 'react';
import { Sparkles, MessageCircle, ChevronDown, CheckCircle2, ShieldCheck, Truck } from 'lucide-react';
import { HomePageConfig } from '../types';
import { RoyalLogo } from './RoyalLogo';

interface HeroBannerProps {
  homeConfig: HomePageConfig;
  onExploreClick: () => void;
  onCoworkingClick: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  homeConfig,
  onExploreClick,
  onCoworkingClick,
  onNavigateSection,
}) => {
  return (
    <section id="top" className="relative min-h-[620px] lg:min-h-[700px] flex items-center justify-center overflow-hidden border-b border-[#c59b27]/20">
      {/* Background Image from Wix with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero_tattoo_bg.jpg"
          alt="Royal Arte e Joias Ambience"
          className="w-full h-full object-cover object-center scale-105 transform filter brightness-45 contrast-125"
        />
        {/* Multilayered Atmospheric Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-[#090a0f]/80 to-[#090a0f]/45" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#090a0f_85%)]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-[#c59b27]/12 rounded-full blur-[140px] pointer-events-none" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 text-center flex flex-col items-center">
        {/* Prominent Logo Mark */}
        <div className="mb-6 transform hover:scale-105 transition-transform duration-300">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-[#c59b27]/60 shadow-[0_0_40px_rgba(197,155,39,0.35)] bg-black p-0.5">
            <img
              src="/royal_logo.png"
              alt="Royal Arte e Joias Logo Oficial"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161822]/90 border border-[#c59b27]/40 shadow-lg shadow-amber-500/10 mb-4 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-[#f5d77f]" />
          <span className="text-[11px] sm:text-xs font-mono tracking-widest text-[#f5d77f] uppercase font-bold">
            ROYAL ARTE E JOIAS • TATTOO STUDIO & SUPPLY
          </span>
        </div>

        {/* Title */}
        <h1 className="font-['Cinzel'] text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white max-w-4xl leading-[1.12] mb-5 drop-shadow-2xl">
          ARTE CORPORAL, JOIAS &{' '}
          <span className="gold-gradient-text drop-shadow-[0_4px_24px_rgba(212,175,55,0.4)]">
            SUPPLY PROFISSIONAL
          </span>
        </h1>

        {/* Subtitle directly from Wix */}
        <p className="text-zinc-200 text-sm sm:text-base lg:text-lg max-w-2xl font-light leading-relaxed mb-8 text-zinc-300/95">
          Conheça nossas artes corporais exclusivas, feitas com materiais de alta qualidade e design único para expressar sua individualidade.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 w-full max-w-md sm:max-w-none">
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-gradient-to-r from-[#c59b27] via-[#d4af37] to-[#e4c055] text-black font-extrabold text-xs uppercase tracking-wider shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-95 transition-all duration-200"
          >
            {homeConfig.heroButtonText}
          </button>

          <button
            onClick={() => onNavigateSection('tatuagens-section')}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-zinc-100 font-semibold text-xs uppercase tracking-wider border border-zinc-700 hover:border-amber-400/50 flex items-center justify-center gap-2 transition-all duration-200"
          >
            Artes Exclusivas
          </button>

          <button
            onClick={() => onNavigateSection('piercings-section')}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-zinc-100 font-semibold text-xs uppercase tracking-wider border border-zinc-700 hover:border-amber-400/50 flex items-center justify-center gap-2 transition-all duration-200"
          >
            Piercing & Joalheria
          </button>

          <a
            href={`https://wa.me/${homeConfig.whatsappNumber}?text=${encodeURIComponent('Olá! Gostaria de falar com o atendimento da Royal Arte e Joias.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-emerald-600/90 hover:bg-emerald-500 text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp (61) 99664-9937</span>
          </a>
        </div>

        {/* Key Highlights */}
        <div className="mt-12 pt-8 border-t border-zinc-800/60 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-4xl text-left">
          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0f111a]/80 border border-zinc-800/80 backdrop-blur-sm">
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-zinc-100">Envio Express DF</div>
              <div className="text-[11px] text-zinc-400">Entrega rápida motoboy ou retirada gratuita</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0f111a]/80 border border-zinc-800/80 backdrop-blur-sm">
            <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-zinc-100">100% Produtos Originais</div>
              <div className="text-[11px] text-zinc-400">Registro Anvisa e laudos sanitários</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0f111a]/80 border border-zinc-800/80 backdrop-blur-sm">
            <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-zinc-100">Shopping Liberty Mall</div>
              <div className="text-[11px] text-zinc-400">Asa Norte, Brasília • Seg à Sex: 09h às 21h</div>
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
