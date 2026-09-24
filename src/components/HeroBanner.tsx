import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { HomePageConfig } from '../types';

interface HeroBannerProps {
  homeConfig: HomePageConfig;
  onExploreClick: () => void;
  onCoworkingClick: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  homeConfig,
  onExploreClick,
  onNavigateSection,
}) => {
  return (
    <section 
      id="top" 
      className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden parallax-strip border-b border-white/10"
      style={{ backgroundImage: `url('/hero_tattoo_bg.jpg')` }}
    >
      {/* Dark Luxury Vignette & Scrim (like high-end Wix strips) */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#08090c] via-[#08090c]/70 to-[#08090c]/50" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#08090c_85%)]" />

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 text-center flex flex-col items-center">
        {/* Subtle Luxury Eyebrow (No AI Sparkles, No Pills) */}
        <p className="text-[11px] sm:text-xs tracking-[0.35em] uppercase text-[#c59b27] font-medium mb-6">
          Estúdio de Arte Corporal & Distribuidora Oficial
        </p>

        {/* Majestic Title */}
        <h1 className="font-['Cinzel'] text-4xl sm:text-6xl lg:text-7xl font-normal tracking-[0.12em] text-white leading-[1.1] mb-6">
          ROYAL ARTE E JOIAS
        </h1>

        {/* Subtitle directly from Wix */}
        <p className="text-zinc-300 text-sm sm:text-base lg:text-lg max-w-2xl font-light leading-relaxed mb-10 tracking-wide text-zinc-300/90">
          Conheça nossas artes corporais exclusivas, feitas com materiais de alta qualidade e design único para expressar sua individualidade.
        </p>

        {/* Minimalist Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 w-full max-w-lg">
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-3.5 bg-[#c59b27] hover:bg-[#d8ae35] text-black font-semibold text-xs uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer shadow-lg shadow-black/60"
          >
            Ver Produtos para Tatuagem
          </button>

          <button
            onClick={() => onNavigateSection('tatuagens-section')}
            className="w-full sm:w-auto px-8 py-3.5 bg-transparent hover:bg-white/10 text-white font-medium text-xs uppercase tracking-[0.2em] border border-white/30 hover:border-white transition-all duration-300 cursor-pointer"
          >
            Artes Exclusivas
          </button>

          <a
            href={`https://wa.me/${homeConfig.whatsappNumber}?text=${encodeURIComponent('Olá! Gostaria de falar com o atendimento da Royal Arte e Joias.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 bg-transparent hover:text-[#c59b27] text-zinc-300 font-medium text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            <span>Contato WhatsApp</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div 
        onClick={() => onNavigateSection('tatuagens-section')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-zinc-500 hover:text-white transition-colors cursor-pointer flex flex-col items-center gap-1 text-[10px] uppercase tracking-widest font-mono"
      >
        <span>Rolar</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  );
};
