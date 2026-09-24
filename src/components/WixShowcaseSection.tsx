import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { HomePageConfig } from '../types';

interface WixShowcaseSectionProps {
  homeConfig: HomePageConfig;
}

export const WixShowcaseSection: React.FC<WixShowcaseSectionProps> = ({
  homeConfig,
}) => {
  return (
    <div className="w-full bg-[#08090c]">
      {/* 1. Full-Width Strip: Artes Exclusivas (Tatuagem) */}
      <section id="tatuagens-section" className="w-full border-b border-white/10 scroll-mt-20">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2">
          {/* Images Column (50% Full-bleed / Edge-to-Edge) */}
          <div className="w-full min-h-[460px] sm:min-h-[580px] grid grid-cols-2 bg-[#0c0d12] border-b lg:border-b-0 lg:border-r border-white/10">
            <div className="wix-img-container h-full border-r border-white/10">
              <img
                src="/showcase/tatuagem-arte-1.jpg"
                alt="Tatuagem Realista Royal Studio"
                className="w-full h-full object-cover filter contrast-105 brightness-95"
              />
            </div>
            <div className="wix-img-container h-full">
              <img
                src="/showcase/tatuagem-arte-2.jpg"
                alt="Arte Corporal Exclusiva"
                className="w-full h-full object-cover filter contrast-105 brightness-95"
              />
            </div>
          </div>

          {/* Text Column (50% Editorial Spacing) */}
          <div className="flex flex-col justify-center px-8 sm:px-14 lg:px-20 py-16 lg:py-24 max-w-2xl bg-[#08090c]">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#c59b27] font-medium mb-3">
              Estúdio • Tatuagem Autoral
            </p>

            <h2 className="font-['Cinzel'] text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-[0.08em] leading-tight mb-6">
              ARTES EXCLUSIVAS
            </h2>

            <p className="text-zinc-300 text-sm sm:text-base font-light leading-relaxed mb-8">
              Oferecemos uma variedade de estilos de tatuagem, desde minimalistas até desenhos coloridos e realistas, feitos por artistas experientes e talentosos.
            </p>

            <div className="space-y-3 mb-10 text-xs text-zinc-300 font-light">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c59b27]" />
                <span>Realismo Preto e Cinza & Texturas Profundas</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c59b27]" />
                <span>Micro-realismo e Traços Fine Line de Precisão</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c59b27]" />
                <span>Fechamentos de Braço, Perna e Costas sob Medida</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c59b27]" />
                <span>Pigmentos Originais Importados com Registro Sanitário</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`https://wa.me/${homeConfig.whatsappNumber}?text=${encodeURIComponent('Olá! Gostaria de consultar orçamento para um projeto de tatuagem na Royal Arte e Joias.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <span>Agendar Projeto</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={homeConfig.instagramStudio}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 text-xs text-zinc-400 hover:text-white uppercase tracking-[0.2em] transition-colors"
              >
                @royaltattoo.studio
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Strip: Piercing & Joalheria */}
      <section id="piercings-section" className="w-full border-b border-white/10 scroll-mt-20">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2">
          {/* Text Column (50% Editorial Spacing) */}
          <div className="order-2 lg:order-1 flex flex-col justify-center px-8 sm:px-14 lg:px-20 py-16 lg:py-24 max-w-2xl bg-[#0a0b10]">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#c59b27] font-medium mb-3">
              Joalheria & Biossegurança Hospitalar
            </p>

            <h2 className="font-['Cinzel'] text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-[0.08em] leading-tight mb-6">
              PIERCING & JOIAS
            </h2>

            <p className="text-zinc-300 text-sm sm:text-base font-light leading-relaxed mb-8">
              Perfurações corporais executadas com técnicas assépticas e joias nobres em titânio grau implante (ASTM F-136) e ouro 18k. Coordenação do piercer especialista John Moura (<span className="text-[#c59b27]">@johnmoura.piercer</span>).
            </p>

            <div className="space-y-3 mb-10 text-xs text-zinc-300 font-light">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c59b27]" />
                <span>Titânio ASTM F-136 Biocompatível e hipoalergênico</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c59b27]" />
                <span>Agulhas americanas estéreis de uso único</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c59b27]" />
                <span>Atendimento personalizado e acompanhamento de cicatrização</span>
              </div>
            </div>

            <div>
              <a
                href={`https://wa.me/${homeConfig.whatsappNumber}?text=${encodeURIComponent('Olá John Moura! Gostaria de agendar um horário para Piercing / Joalheria na Royal.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <span>Agendar com @johnmoura.piercer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Images Column (50% Full-bleed) */}
          <div className="order-1 lg:order-2 w-full min-h-[460px] sm:min-h-[580px] grid grid-cols-2 bg-[#0c0d12] border-b lg:border-b-0 lg:border-l border-white/10">
            <div className="wix-img-container h-full border-r border-white/10">
              <img
                src="/showcase/piercing-joias-1.jpg"
                alt="Piercing Joias Titânio"
                className="w-full h-full object-cover filter contrast-105 brightness-95"
              />
            </div>
            <div className="wix-img-container h-full">
              <img
                src="/showcase/piercing-joias-2.jpg"
                alt="Perfuração Segura Royal Studio"
                className="w-full h-full object-cover filter contrast-105 brightness-95"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Parallax Quote Statement Strip */}
      <section 
        className="w-full py-28 px-6 parallax-strip relative flex items-center justify-center border-b border-white/10"
        style={{ backgroundImage: `url('/hero_tattoo_bg.jpg')` }}
      >
        <div className="absolute inset-0 bg-[#08090c]/85" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#c59b27] font-medium mb-4">
            Curadoria & Excelência
          </p>
          <blockquote className="font-['Cinzel'] text-2xl sm:text-3xl lg:text-4xl font-normal text-white tracking-[0.1em] leading-relaxed">
            “A ARTE CORPORAL ELEVADA AO PADRÃO DE JOALHERIA.”
          </blockquote>
          <p className="mt-4 text-xs font-mono tracking-widest text-zinc-400">
            SHOPPING LIBERTY MALL • ASA NORTE, BRASÍLIA - DF
          </p>
        </div>
      </section>

      {/* 4. Full-Width Strip: Cursos de Tatuagem e Piercing (Aprenda Conosco) */}
      <section id="cursos-section" className="w-full border-b border-white/10 scroll-mt-20">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2">
          {/* Image Column */}
          <div className="w-full min-h-[460px] sm:min-h-[580px] bg-[#0c0d12] border-b lg:border-b-0 lg:border-r border-white/10 wix-img-container">
            <img
              src="/showcase/cursos-aprenda.jpg"
              alt="Aprenda Conosco Cursos Royal Tattoo"
              className="w-full h-full object-cover filter contrast-105 brightness-95"
            />
          </div>

          {/* Text Column */}
          <div className="flex flex-col justify-center px-8 sm:px-14 lg:px-20 py-16 lg:py-24 max-w-2xl bg-[#08090c]">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#c59b27] font-medium mb-3">
              Cursos & Formação
            </p>

            <h2 className="font-['Cinzel'] text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-[0.08em] leading-tight mb-6">
              APRENDA CONOSCO
            </h2>

            <p className="text-zinc-300 text-sm sm:text-base font-light leading-relaxed mb-8">
              Aqui você aprende com os melhores profissionais, com vasta experiência e que são referência no mercado.
            </p>

            <div className="border-t border-b border-white/10 py-6 mb-8 space-y-4 text-xs text-zinc-300 font-light">
              <div>
                <strong className="text-white block font-medium uppercase tracking-wider mb-1">
                  Curso de Tatuagem Realista & Fine Line
                </strong>
                <span className="text-zinc-400">
                  Fundamentos de maquinário rotativo, calibração de cartuchos, transferência de decalque sem falhas e saturação precisa.
                </span>
              </div>
              <div className="pt-3 border-t border-white/5">
                <strong className="text-white block font-medium uppercase tracking-wider mb-1">
                  Formação Profissional em Body Piercing
                </strong>
                <span className="text-zinc-400">
                  Técnicas assépticas, anatomia das perfurações, seleção de joias biocompatíveis e normas sanitárias.
                </span>
              </div>
            </div>

            <div>
              <a
                href={`https://wa.me/${homeConfig.whatsappNumber}?text=${encodeURIComponent('Olá! Gostaria de receber a grade curricular e informações sobre os Cursos da Royal Tattoo.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <span>Informações sobre Turmas</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
