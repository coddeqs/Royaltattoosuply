import React from 'react';
import { ArrowRight, MapPin, Clock, Phone, Mail } from 'lucide-react';
import { HomePageConfig } from '../types';

interface StudioCoworkingSectionProps {
  homeConfig: HomePageConfig;
}

export const StudioCoworkingSection: React.FC<StudioCoworkingSectionProps> = ({
  homeConfig,
}) => {
  return (
    <section id="studio-coworking" className="w-full bg-[#06070a] border-t border-b border-white/10 scroll-mt-20">
      {/* Full-width strip: Coworking & Bancadas */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-2">
        {/* Left: Image Container */}
        <div className="w-full min-h-[460px] sm:min-h-[580px] bg-[#0c0d12] border-b lg:border-b-0 lg:border-r border-white/10 wix-img-container">
          <img
            src="/products/bancada-royal-studio.png"
            alt="Bancadas Royal Studio Liberty Mall"
            className="w-full h-full object-cover filter contrast-105 brightness-95"
          />
        </div>

        {/* Right: Editorial Content */}
        <div className="flex flex-col justify-center px-8 sm:px-14 lg:px-20 py-16 lg:py-24 max-w-2xl bg-[#08090c]">
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#c59b27] font-medium mb-3">
            Espaço Profissional • Liberty Mall
          </p>

          <h2 className="font-['Cinzel'] text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-[0.08em] leading-tight mb-6">
            BANCADAS & COWORKING
          </h2>

          <p className="text-zinc-300 text-sm sm:text-base font-light leading-relaxed mb-8">
            Infraestrutura completa de alto padrão no Shopping Liberty Mall para tatuadores residentes e convidados (Guest Spot). Trabalhe no ponto mais nobre da Asa Norte com recepção climatizada e suporte total.
          </p>

          <div className="space-y-3.5 mb-10 text-xs text-zinc-300 font-light">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c59b27]" />
              <span>Maca profissional reclinável, mocho ergonômico e bancada inox</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c59b27]" />
              <span>Iluminação de estúdio profissional para fotos em alta resolução</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c59b27]" />
              <span>Autoclavação, descarte biológico hospitalar e alvará sanitário</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c59b27]" />
              <span>Acesso direto à loja de supply para reposição instantânea de materiais</span>
            </div>
          </div>

          <div>
            <a
              href={`https://wa.me/${homeConfig.whatsappNumber}?text=${encodeURIComponent('Olá! Gostaria de consultar disponibilidade para locação de Bancada / Guest Spot no Liberty Mall.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <span>Consultar Vagas de Bancada</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Location Bar (Nossa Loja) */}
      <div id="nossa-loja" className="w-full border-t border-white/10 bg-[#08090c] py-16 px-6 sm:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#c59b27] font-medium block mb-2">
              Endereço
            </span>
            <h4 className="font-['Cinzel'] text-xl font-normal text-white mb-2">
              Shopping Liberty Mall
            </h4>
            <p className="text-xs text-zinc-400 font-light leading-relaxed">
              {homeConfig.storeAddress}
            </p>
          </div>

          <div>
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#c59b27] font-medium block mb-2">
              Funcionamento
            </span>
            <h4 className="font-['Cinzel'] text-xl font-normal text-white mb-2">
              Horários
            </h4>
            <p className="text-xs text-zinc-400 font-light leading-relaxed">
              Segunda a Sexta : 09:00 às 21:00<br />
              Domingo: Somente horários agendados
            </p>
          </div>

          <div>
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#c59b27] font-medium block mb-2">
              Canais Oficiais
            </span>
            <h4 className="font-['Cinzel'] text-xl font-normal text-white mb-2">
              Atendimento
            </h4>
            <p className="text-xs text-zinc-400 font-light leading-relaxed">
              Tel: (61) 99664-9937<br />
              Email: tattooesupply@gmail.com<br />
              Instagram: @royaltattoo.studio
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
