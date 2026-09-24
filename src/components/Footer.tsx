import React from 'react';
import { Instagram, Phone, Mail, MapPin, Clock, ShieldCheck, Heart } from 'lucide-react';
import { HomePageConfig } from '../types';
import { RoyalLogo } from './RoyalLogo';

interface FooterProps {
  homeConfig: HomePageConfig;
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ homeConfig, onNavigateSection }) => {
  return (
    <footer className="bg-[#06070a] border-t border-[#c59b27]/20 pt-16 pb-12 text-zinc-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <RoyalLogo size="md" />
              <div>
                <span className="font-['Cinzel'] text-lg font-black tracking-wider text-white">
                  ROYAL
                </span>
                <span className="font-['Cinzel'] text-xs font-bold text-[#c59b27] ml-1 uppercase">
                  ARTE E JOIAS
                </span>
              </div>
            </div>

            <p className="text-zinc-400 leading-relaxed font-light">
              Conheça nossas artes corporais exclusivas, feitas com materiais de alta qualidade e design único para expressar sua individualidade. Tatuagens, piercings de precisão, cursos e supply oficial no Liberty Mall.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={homeConfig.instagramStudio}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-pink-400 border border-zinc-800 transition-all"
                title="Instagram Studio @royaltattoo.studio"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={homeConfig.instagramSupply}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-amber-300 border border-zinc-800 transition-all"
                title="Instagram Supply @royaltattoo.supply"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${homeConfig.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-emerald-400 border border-zinc-800 transition-all"
                title="WhatsApp Oficial"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="mailto:tattooesupply@gmail.com"
                className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-amber-300 border border-zinc-800 transition-all"
                title="Email tattooesupply@gmail.com"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Departamentos & Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Cinzel']">
              Departamentos
            </h4>
            <ul className="space-y-2 text-zinc-400">
              <li>
                <button onClick={() => onNavigateSection('tatuagens-section')} className="hover:text-amber-300 transition-colors">
                  Artes Exclusivas (Tatuagem)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('piercings-section')} className="hover:text-amber-300 transition-colors">
                  Piercing & Joalheria em Titânio
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('cursos-section')} className="hover:text-amber-300 transition-colors">
                  Cursos de Tatuagem e Piercing
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('catalogo')} className="hover:text-amber-300 transition-colors">
                  Produtos para Tatuagem (Supply)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('studio-coworking')} className="hover:text-amber-300 transition-colors">
                  Locação de Bancadas (Coworking)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Nossa Loja & Horários */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Cinzel']">
              Nossa Loja
            </h4>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2 text-zinc-300">
                <MapPin className="w-4 h-4 text-[#c59b27] flex-shrink-0 mt-0.5" />
                <span>{homeConfig.storeAddress}</span>
              </div>
              <div className="flex items-start gap-2 text-zinc-400">
                <Clock className="w-4 h-4 text-[#c59b27] flex-shrink-0 mt-0.5" />
                <span className="font-mono text-[11px] leading-relaxed">{homeConfig.businessHours}</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-300">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span className="font-mono">{homeConfig.whatsappDisplay}</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-300">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span className="font-mono text-[11px]">tattooesupply@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Col 4: Garantia & Atendimento ao Cliente */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Cinzel']">
              Atendimento ao Cliente
            </h4>
            <p className="text-zinc-400 leading-relaxed font-light">
              Produtos originais e regulamentados com laudo sanitário. Entregas expressas em Brasília com suporte técnico de tatuadores e piercers.
            </p>
            <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-2.5 text-zinc-300">
              <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <div className="text-[11px]">
                <div className="font-bold text-white">Procedência Certificada</div>
                <div>Garantia total de autenticidade Anvisa</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-500 text-[11px]">
          <div>
            © 2026 Royal Arte e Joias • Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-1">
            <span>Brasília - DF • Shopping Liberty Mall</span>
            <span className="text-amber-400">⚜️</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
