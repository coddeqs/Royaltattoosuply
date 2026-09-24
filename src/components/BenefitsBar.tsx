import React from 'react';
import { Truck, ShieldCheck, CreditCard, Award } from 'lucide-react';

export const BenefitsBar: React.FC = () => {
  const benefits = [
    {
      icon: Truck,
      title: 'Entrega Express DF & Brasil',
      desc: 'Motoboy rápido para o DF ou envio via Sedex/Jadlog para todo o país.',
    },
    {
      icon: ShieldCheck,
      title: 'Registro Anvisa & Autenticidade',
      desc: 'Tintas e cartuchos com selo de autenticidade e laudos sanitários.',
    },
    {
      icon: CreditCard,
      title: 'Desconto no PIX & até 12x',
      desc: 'Condições especiais para tatuadores e estúdios parceiros.',
    },
    {
      icon: Award,
      title: 'Curadoria de Artistas Profissionais',
      desc: 'Materiais testados e aprovados na rotina diária do Royal Tattoo Studio.',
    },
  ];

  return (
    <div className="border-b border-[#c59b27]/15 bg-[#0a0c12]/90 py-6 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((b, i) => {
          const Icon = b.icon;
          return (
            <div
              key={i}
              className="flex items-start gap-3.5 p-3 rounded-xl bg-zinc-900/30 border border-zinc-800/40 hover:border-amber-500/30 transition-all group"
            >
              <div className="p-2.5 rounded-lg bg-gradient-to-br from-[#c59b27]/20 to-[#8c6d15]/10 text-[#d4af37] border border-[#c59b27]/30 group-hover:scale-110 transition-transform">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-zinc-100 uppercase tracking-wide group-hover:text-amber-300 transition-colors">
                  {b.title}
                </h4>
                <p className="text-[12px] text-zinc-400 mt-0.5 leading-snug font-light">
                  {b.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
