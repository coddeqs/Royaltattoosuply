import React from 'react';
import { Instagram, Phone, Mail, MapPin, Clock, ShieldCheck, CheckCircle2, Award } from 'lucide-react';
import { HomePageConfig } from '../types';
import { RoyalLogo } from './RoyalLogo';

interface FooterProps {
  homeConfig: HomePageConfig;
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ homeConfig, onNavigateSection }) => {
  return (
    <footer id="nossa-loja" className="w-full bg-[#050608] border-t border-white/10 text-zinc-400 text-xs scroll-mt-10">
      {/* Top Gold Accent Line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#c59b27]/80 to-transparent" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-16 sm:pt-20 pb-12">
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          
          {/* Column 1: Brand & Manifesto (lg: 4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-start space-y-4">
            <div 
              onClick={() => onNavigateSection('top')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <RoyalLogo size="md" />
              <div className="flex flex-col">
                <span className="font-['Cinzel'] text-xl font-normal tracking-[0.2em] text-white group-hover:text-[#c59b27] transition-colors">
                  ROYAL
                </span>
                <span className="text-[9.5px] tracking-[0.35em] text-[#c59b27] uppercase font-light -mt-0.5">
                  Arte, Joias & Supply
                </span>
              </div>
            </div>

            <p className="text-xs text-zinc-400 font-light leading-relaxed max-w-sm pt-1">
              Curadoria especializada em arte corporal de alto padrão, joalheria de precisão em titânio cirúrgico, cursos de formação e equipamentos profissionais para tatuadores no Shopping Liberty Mall, Brasília - DF.
            </p>

            {/* Social & Contact Links */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={homeConfig.instagramStudio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-[#c59b27] hover:text-black text-zinc-300 border border-white/10 transition-all text-[11px]"
                title="Instagram Studio"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>@royaltattoo.studio</span>
              </a>

              <a
                href={homeConfig.instagramSupply}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-[#c59b27] hover:text-black text-zinc-300 border border-white/10 transition-all text-[11px]"
                title="Instagram Supply"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>@royaltattoo.supply</span>
              </a>
            </div>
          </div>

          {/* Column 2: Departamentos & Serviços (lg: 3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-[11px] font-semibold text-white uppercase tracking-[0.2em] font-mono">
              Departamentos
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400 font-light">
              <li>
                <button
                  onClick={() => onNavigateSection('tatuagens-section')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Artes Exclusivas (Tatuagem)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('piercings-section')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Piercing & Joalheria em Titânio
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('cursos-section')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Cursos de Formação Profissional
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('catalogo')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Loja de Supply (Tintas & Agulhas)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('studio-coworking')}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Locação de Bancadas & Guest Spot
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Procedência & Políticas (lg: 2 cols) */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-[11px] font-semibold text-white uppercase tracking-[0.2em] font-mono">
              Compromisso
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400 font-light">
              <li className="flex items-center gap-2 text-zinc-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#c59b27] flex-shrink-0" />
                <span>Registro Anvisa</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#c59b27] flex-shrink-0" />
                <span>Autoclave Hospitalar</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#c59b27] flex-shrink-0" />
                <span>Joias Titânio G23</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#c59b27] flex-shrink-0" />
                <span>Envio Express DF</span>
              </li>
              <li className="flex items-center gap-2 text-zinc-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#c59b27] flex-shrink-0" />
                <span>Sedex Nacional</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Nossa Loja & Atendimento (lg: 3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-[11px] font-semibold text-white uppercase tracking-[0.2em] font-mono">
              Nossa Loja & Sede
            </h4>
            <ul className="space-y-3 text-xs text-zinc-400 font-light">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#c59b27] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {homeConfig.storeAddress}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-3.5 h-3.5 text-[#c59b27] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {homeConfig.businessHours}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-[#c59b27] shrink-0" />
                <a 
                  href={`https://wa.me/${homeConfig.whatsappNumber}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: <span className="text-zinc-200 font-mono">{homeConfig.whatsappDisplay}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#c59b27] shrink-0" />
                <a 
                  href="mailto:tattooesupply@gmail.com"
                  className="hover:text-white transition-colors font-mono"
                >
                  tattooesupply@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Payment & Security Strip */}
        <div className="py-6 border-b border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          {/* Payment Badges */}
          <div className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
            <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 mr-1">
              Formas de Pagamento:
            </span>
            <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[10px] font-mono font-medium text-[#c59b27]">
              PIX (5% OFF)
            </span>
            <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-300">
              VISA
            </span>
            <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-300">
              MASTERCARD
            </span>
            <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-300">
              ELO
            </span>
            <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-300">
              PARCELAMENTO ATÉ 10X
            </span>
          </div>

          {/* Security & Health Standards */}
          <div className="flex items-center gap-4 text-[11px] text-zinc-400">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Ambiente Seguro SSL 256-bit</span>
            </div>
            <span className="text-zinc-700">•</span>
            <div className="flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#c59b27]" />
              <span>Alvará Sanitário DF</span>
            </div>
          </div>
        </div>

        {/* Corporate & Legal Identification Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-zinc-500 font-light text-center sm:text-left">
          <p>
            © 2026 <strong className="text-zinc-300 font-normal">ROYAL ARTE E JOIAS & ROYAL TATTOO SUPPLY LTDA.</strong> • CNPJ: <strong className="text-zinc-300 font-normal">54.128.930/0001-44</strong> • Shopping Liberty Mall, Asa Norte, Brasília - DF.
          </p>
          <div className="flex items-center gap-2 text-zinc-400">
            <span>Brasília • Brasil</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
