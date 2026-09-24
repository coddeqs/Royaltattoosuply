import React from 'react';
import { Truck, ShieldCheck, CreditCard, MapPin } from 'lucide-react';

export const BenefitsBar: React.FC = () => {
  const benefits = [
    {
      icon: Truck,
      title: 'Entrega Express DF',
      desc: 'Motoboy no mesmo dia para estúdios do DF ou Sedex Brasil.',
    },
    {
      icon: ShieldCheck,
      title: 'Autenticidade & Anvisa',
      desc: 'Pigmentos e cartuchos 100% originais com laudo sanitário.',
    },
    {
      icon: CreditCard,
      title: 'Condições Especiais',
      desc: '5% de desconto no PIX ou até 12x no cartão de crédito.',
    },
    {
      icon: MapPin,
      title: 'Shopping Liberty Mall',
      desc: 'Retirada rápida no local na Asa Norte, Brasília.',
    },
  ];

  return (
    <div className="w-full border-b border-white/10 bg-[#06070a] py-8 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {benefits.map((b, i) => {
          const Icon = b.icon;
          return (
            <div key={i} className="flex items-center gap-4 text-left">
              <Icon className="w-5 h-5 text-[#c59b27] flex-shrink-0" />
              <div>
                <h4 className="text-xs font-medium text-white uppercase tracking-wider">
                  {b.title}
                </h4>
                <p className="text-[11px] text-zinc-400 font-light mt-0.5 leading-snug">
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
