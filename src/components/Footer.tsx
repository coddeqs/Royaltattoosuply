import React from 'react';
import { Instagram, Phone, MapPin, Clock, ShieldCheck, Heart } from 'lucide-react';
import { HomePageConfig } from '../types';

interface FooterProps {
  homeConfig: HomePageConfig;
}

export const Footer: React.FC<FooterProps> = ({ homeConfig }) => {
  return (
    <footer className="bg-[#07080c] border-t border-[#c59b27]/20 pt-16 pb-12 text-zinc-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full p-0.5 bg-gradient-to-tr from-[#8c6d15] to-[#f5d77f]">
                <img src="/royal_logo.png" alt="Royal Logo" className="w-full h-full rounded-full object-cover" />
              </div>
              <div>
                <span className="font-['Cinzel'] text-lg font-bold tracking-wider text-white">
                  ROYAL
                </span>
                <span className="font-['Cinzel'] text-xs font-semibold text-[#c59b27] ml-1 uppercase">
                  SUPPLY
                </span>
              </div>
            </div>

            <p className="text-zinc-400 leading-relaxed font-light">
              Distribuidora e estúdio especializado em tatuagens realistas, perfurações de alta precisão e coworking profissional para artistas em Brasília e todo o Brasil.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={homeConfig.instagramStudio}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-pink-400 border border-zinc-800 transition-all"
                title="Instagram Studio"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={homeConfig.instagramSupply}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-amber-300 border border-zinc-800 transition-all"
                title="Instagram Supply"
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
            </div>
          </div>

          {/* Col 2: Departamentos */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Cinzel']">
              Categorias
            </h4>
            <ul className="space-y-2 text-zinc-400">
              <li className="hover:text-amber-300 cursor-pointer transition-colors">Tintas Dynamic Originais</li>
              <li className="hover:text-amber-300 cursor-pointer transition-colors">Cartuchos Arkham & Scarlat</li>
              <li className="hover:text-amber-300 cursor-pointer transition-colors">Vaselinas Reilly & Géis</li>
              <li className="hover:text-amber-300 cursor-pointer transition-colors">Biossegurança, Luvas & EPIs</li>
              <li className="hover:text-amber-300 cursor-pointer transition-colors">Peles Artificiais Artpig</li>
              <li className="hover:text-amber-300 cursor-pointer transition-colors">Locação de Bancadas Mensais</li>
            </ul>
          </div>

          {/* Col 3: Unidade Física & Horários */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Cinzel']">
              Localização & Horários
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
            </div>
          </div>

          {/* Col 4: Garantia & Segurança */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-['Cinzel']">
              Segurança & Procedência
            </h4>
            <p className="text-zinc-400 leading-relaxed font-light">
              Trabalhamos exclusivamente com distribuidores homologados e produtos devidamente notificados e registrados na Agência Nacional de Vigilância Sanitária (ANVISA).
            </p>
            <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center gap-2.5 text-zinc-300">
              <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <div className="text-[11px]">
                <div className="font-bold text-white">Compra 100% Segura</div>
                <div>Garantia total de autenticidade</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-500 text-[11px]">
          <div>
            © 2026 Royal Tattoo Supply & Studio. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-1">
            <span>Desenvolvido para tatuadores de elite</span>
            <span className="text-amber-400">⚜️</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
