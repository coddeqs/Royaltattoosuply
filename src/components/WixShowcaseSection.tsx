import React from 'react';
import { Sparkles, Calendar, MessageCircle, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { HomePageConfig } from '../types';

interface WixShowcaseSectionProps {
  homeConfig: HomePageConfig;
}

export const WixShowcaseSection: React.FC<WixShowcaseSectionProps> = ({
  homeConfig,
}) => {
  return (
    <div className="space-y-16 py-12">
      {/* 1. Artes Exclusivas (Tatuagem) */}
      <section id="tatuagens-section" className="scroll-mt-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#121422] to-[#0a0c14] border border-zinc-800/80 hover:border-[#c59b27]/40 transition-all duration-300 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Text side */}
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Royal Studio • Brasília Asa Norte</span>
              </div>

              <h2 className="font-['Cinzel'] text-2xl sm:text-4xl font-black text-white leading-tight">
                ARTES EXCLUSIVAS &{' '}
                <span className="gold-gradient-text">TATUAGEM REALISTA</span>
              </h2>

              <p className="text-sm text-zinc-300 leading-relaxed font-light">
                Oferecemos uma variedade de estilos de tatuagem, desde minimalistas até desenhos coloridos e realistas, feitos por artistas experientes e talentosos. Cada arte é projetada sob medida para a anatomia de cada cliente, garantindo um resultado marcante e duradouro.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-zinc-300">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#c59b27]" />
                  <span>Realismo Preto e Cinza</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#c59b27]" />
                  <span>Micro-realismo e Fine Line</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#c59b27]" />
                  <span>Fechamentos de Braço & Costas</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#c59b27]" />
                  <span>Pigmentos Originais Anvisa</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <a
                  href={`https://wa.me/${homeConfig.whatsappNumber}?text=${encodeURIComponent('Olá! Gostaria de fazer um orçamento de tatuagem com a equipe da Royal Tattoo.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#c59b27] to-[#d4af37] text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-amber-500/20 hover:scale-105 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Agendar Projeto no WhatsApp</span>
                </a>

                <a
                  href={homeConfig.instagramStudio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-semibold uppercase tracking-wider border border-zinc-700 flex items-center gap-1.5 transition-all"
                >
                  <span>Portfólio no Instagram</span>
                  <ArrowRight className="w-3.5 h-3.5 text-pink-400" />
                </a>
              </div>
            </div>

            {/* Images side */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden border border-zinc-800 shadow-xl group aspect-[3/4]">
                <img
                  src="/showcase/tatuagem-arte-1.jpg"
                  alt="Tatuagem Realista Royal Studio"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter contrast-105"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-zinc-800 shadow-xl group aspect-[3/4] mt-6 sm:mt-8">
                <img
                  src="/showcase/tatuagem-arte-2.jpg"
                  alt="Tatuagem Realista Detalhe"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter contrast-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Piercing & Joalheria */}
      <section id="piercings-section" className="scroll-mt-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-bl from-[#151726] to-[#0b0c16] border border-[#c59b27]/30 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Images side */}
            <div className="lg:col-span-6 order-2 lg:order-1 grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden border border-zinc-800 shadow-xl group aspect-[3/4]">
                <img
                  src="/showcase/piercing-joias-1.jpg"
                  alt="Piercing e Joalheria Titânio"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-zinc-800 shadow-xl group aspect-[3/4] -mt-6 sm:-mt-8">
                <img
                  src="/showcase/piercing-joias-2.jpg"
                  alt="Joias de Alta Precisão"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Text side */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Perfuração Segura & Assepsia Hospitalar</span>
              </div>

              <h2 className="font-['Cinzel'] text-2xl sm:text-4xl font-black text-white leading-tight">
                BODY PIERCING &{' '}
                <span className="gold-gradient-text">ALTA JOALHERIA</span>
              </h2>

              <p className="text-sm text-zinc-300 leading-relaxed font-light">
                Procedimentos realizados em ambiente asséptico rigoroso com joalheria em titânio grau implante (ASTM F-136) e ouro 18k. Sob a coordenação do especialista John Moura (<span className="text-amber-300 font-semibold">@johnmoura.piercer</span>).
              </p>

              <div className="space-y-2 text-xs text-zinc-300">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#c59b27]" />
                  <span>Joias biocompatíveis hipoalergênicas livres de níquel</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#c59b27]" />
                  <span>Agulhas americanas descartáveis estéreis</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#c59b27]" />
                  <span>Acompanhamento completo de pós-aplicação e cicatrização</span>
                </div>
              </div>

              <div className="pt-4">
                <a
                  href={`https://wa.me/${homeConfig.whatsappNumber}?text=${encodeURIComponent('Olá John Moura! Gostaria de informações para colocação de Piercing / Joalheria.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-700/20 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Agendar com @johnmoura.piercer</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Cursos de Tatuagem e Piercing (Aprenda Conosco) */}
      <section id="cursos-section" className="scroll-mt-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-r from-[#11131e] via-[#161828] to-[#11131e] border border-zinc-800/80 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5 text-[#f5d77f]" />
                <span>Formação Profissional • Turmas Reduzidas</span>
              </div>

              <h2 className="font-['Cinzel'] text-2xl sm:text-4xl font-black text-white leading-tight">
                CURSOS DE TATUAGEM & PIERCING{' '}
                <span className="gold-gradient-text">• APRENDA CONOSCO</span>
              </h2>

              <p className="text-sm text-zinc-300 leading-relaxed font-light">
                Aqui você aprende com os melhores profissionais, com vasta experiência e que são referência no mercado. Metodologia prática com bancadas reais, técnicas de decalque, aplicação precisa de agulhas e cartuchos, biossegurança da Anvisa e gestão de carreira.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-zinc-300">
                <div className="p-3 rounded-xl bg-black/40 border border-zinc-800">
                  <strong className="text-amber-200 block mb-1">Curso de Tatuagem do Zero ao Pro:</strong>
                  Fundamentos de máquinas Pen, anatomia de agulhas, diluição de sumi e treino intensivo em pele artificial.
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-zinc-800">
                  <strong className="text-amber-200 block mb-1">Curso de Body Piercing Completo:</strong>
                  Biomecânica de perfurações, calibragem de cateteres, autoclavação e conduta com clientes.
                </div>
              </div>

              <div className="pt-4">
                <a
                  href={`https://wa.me/${homeConfig.whatsappNumber}?text=${encodeURIComponent('Olá! Gostaria de informações sobre os Cursos de Tatuagem e Piercing na Royal.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#c59b27] to-[#d4af37] text-black font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 hover:scale-105 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Consultar Próximas Turmas & Vagas</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#c59b27]/40 shadow-2xl group">
                <img
                  src="/showcase/cursos-aprenda.jpg"
                  alt="Aprenda Conosco Cursos Royal Tattoo"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
