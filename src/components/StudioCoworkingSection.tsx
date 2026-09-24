import React from 'react';
import { Sparkles, Calendar, Award, MapPin, MessageCircle, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { HomePageConfig } from '../types';

interface StudioCoworkingSectionProps {
  homeConfig: HomePageConfig;
}

export const StudioCoworkingSection: React.FC<StudioCoworkingSectionProps> = ({
  homeConfig,
}) => {
  return (
    <section id="studio-coworking" className="py-20 px-4 sm:px-6 bg-[#0a0c13] border-t border-b border-[#c59b27]/20 relative overflow-hidden">
      {/* Glow decorative background */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#c59b27]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#c59b27]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181a26] border border-[#c59b27]/30 text-amber-300 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#f5d77f]" />
            <span>Royal Studio • Liberty Mall Asa Norte</span>
          </div>

          <h2 className="font-['Cinzel'] text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            TATUAGEM REALISTA,{' '}
            <span className="gold-gradient-text">JOALHERIA & COWORKING</span>
          </h2>

          <p className="mt-4 text-zinc-300 text-sm sm:text-base font-light leading-relaxed">
            Muito mais do que uma distribuidora. O Royal Tattoo Studio é um centro integrado de arte corporal, joalheria em titânio e coworking profissional para tatuadores residentes e convidados (Guest Spot).
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Card 1: Tatuagem Realista */}
          <div className="group rounded-3xl bg-[#11131e] border border-zinc-800/80 hover:border-[#c59b27]/40 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-2xl hover:shadow-amber-500/5">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-5 border border-amber-500/20 group-hover:scale-110 transition-transform">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-['Cinzel'] text-xl font-bold text-white mb-2">
                Tatuagem Realista & Autoral
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light mb-4">
                Especialistas em projetos realistas de grande escala, micro-realismo, preto & cinza sombreado e coberturas complexas. Artistas premiados com portfólio de excelência.
              </p>
              <ul className="space-y-2 text-xs text-zinc-300">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#c59b27]" />
                  <span>Projetos 100% exclusivos e personalizados</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#c59b27]" />
                  <span>Agenda aberta para novos projetos</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#c59b27]" />
                  <span>Pigmentos originais com alta retenção</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-zinc-800/80 mt-6">
              <a
                href={homeConfig.instagramStudio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 transition-colors uppercase tracking-wider"
              >
                <span>Ver Portfólio @royaltattoo.studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 2: Piercing de Luxo & Joias */}
          <div className="group rounded-3xl bg-[#11131e] border border-zinc-800/80 hover:border-[#c59b27]/40 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-2xl hover:shadow-amber-500/5">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-5 border border-amber-500/20 group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-['Cinzel'] text-xl font-bold text-white mb-2">
                Body Piercing & Alta Joalheria
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-light mb-4">
                Perfurações com técnicas assépticas hospitalares e joalheria de titânio grau implante (ASTM F-136) e ouro 18k. Sob comando do piercer especialista John Moura.
              </p>
              <ul className="space-y-2 text-xs text-zinc-300">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#c59b27]" />
                  <span>Titânio ASTM F-136 e Ouro 18k</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#c59b27]" />
                  <span>Atendimento com @johnmoura.piercer</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#c59b27]" />
                  <span>Cicatrização acompanhada passo a passo</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-zinc-800/80 mt-6">
              <a
                href={`https://wa.me/${homeConfig.whatsappNumber}?text=${encodeURIComponent('Olá! Gostaria de agendar um horário para Piercing / Joalheria.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 transition-colors uppercase tracking-wider"
              >
                <span>Agendar Horário de Piercing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 3: Coworking & Cursos */}
          <div className="group rounded-3xl bg-gradient-to-b from-[#161828] to-[#11131e] border border-[#c59b27]/40 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-2xl hover:shadow-amber-500/10">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-[#f5d77f] flex items-center justify-center mb-5 border border-amber-500/40 group-hover:scale-110 transition-transform">
                <Calendar className="w-6 h-6" />
              </div>
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-['Cinzel'] text-xl font-bold text-white">
                  Coworking & Cursos
                </h3>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Vagas Abertas
                </span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-light mb-4">
                Locação de bancadas completas para artistas residentes e guests com suporte total. Cursos de tatuagem e piercing para quem busca profissionalização de alto nível.
              </p>
              <ul className="space-y-2 text-xs text-zinc-300">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#c59b27]" />
                  <span>Infraestrutura completa: macas, mochos, autoclave</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#c59b27]" />
                  <span>Descarte biológico hospitalar incluso</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#c59b27]" />
                  <span>Localização central: Liberty Mall Asa Norte</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-zinc-800/80 mt-6">
              <a
                href={`https://wa.me/${homeConfig.whatsappNumber}?text=${encodeURIComponent('Olá! Gostaria de informações sobre locação de Bancada / Guest Spot ou Cursos.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#c59b27] to-[#d4af37] text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md shadow-amber-500/10 hover:shadow-amber-500/30"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Reservar Bancada / Informações</span>
              </a>
            </div>
          </div>
        </div>

        {/* Location Banner */}
        <div className="mt-12 p-6 rounded-3xl bg-[#0f111a] border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Venha tomar um café em nosso espaço</h4>
              <p className="text-xs text-zinc-400 mt-0.5">
                {homeConfig.storeAddress}
              </p>
              <p className="text-[11px] text-zinc-500 font-mono mt-1">
                {homeConfig.businessHours}
              </p>
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=Shopping+Liberty+Mall+Brasilia"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-amber-300 text-xs font-semibold uppercase tracking-wider border border-zinc-700 hover:border-amber-400/40 flex-shrink-0 transition-all"
          >
            Como Chegar no Maps
          </a>
        </div>
      </div>
    </section>
  );
};
