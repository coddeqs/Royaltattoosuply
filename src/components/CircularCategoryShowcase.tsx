import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { ProductCategory } from '../types';

interface CircularCategoryShowcaseProps {
  onSelectCategory: (cat: ProductCategory) => void;
  onSelectSection: (sectionId: string) => void;
}

export const CircularCategoryShowcase: React.FC<CircularCategoryShowcaseProps> = ({
  onSelectCategory,
  onSelectSection,
}) => {
  const items = [
    {
      title: 'Tintas Importadas',
      subtitle: 'Dynamic Ink Original',
      image: '/products/dynamic-triple-black.png',
      action: () => onSelectCategory('tintas'),
      badge: 'Dynamic'
    },
    {
      title: 'Cartuchos',
      subtitle: 'Arkham, Scarlat & WJX',
      image: '/products/cartucho-arkham.png',
      action: () => onSelectCategory('cartuchos'),
      badge: 'Cirúrgicos'
    },
    {
      title: 'Tatuagem Realista',
      subtitle: 'Artes Exclusivas',
      image: '/showcase/tatuagem-arte-1.jpg',
      action: () => onSelectSection('tatuagens-section'),
      badge: 'Studio'
    },
    {
      title: 'Piercing & Joias',
      subtitle: 'Titânio ASTM F-136',
      image: '/showcase/piercing-joias-1.jpg',
      action: () => onSelectSection('piercings-section'),
      badge: 'Joalheria'
    },
    {
      title: 'Cursos & Treino',
      subtitle: 'Aprenda Conosco',
      image: '/showcase/cursos-aprenda.jpg',
      action: () => onSelectSection('cursos-section'),
      badge: 'Formação'
    },
    {
      title: 'Cuidados & Vaselinas',
      subtitle: 'Reilly Tattoo & Jelly',
      image: '/products/vaselina-reilly.jpg',
      action: () => onSelectCategory('cuidados'),
      badge: 'Cicatrização'
    },
    {
      title: 'Biossegurança',
      subtitle: 'EPIs & Assepsia',
      image: '/products/babador-preto.jpg',
      action: () => onSelectCategory('biosseguranca'),
      badge: 'Anvisa'
    },
    {
      title: 'Coworking & Bancadas',
      subtitle: 'Shopping Liberty Mall',
      image: '/products/bancada-royal-studio.png',
      action: () => onSelectCategory('coworking'),
      badge: 'Vagas Abertas'
    }
  ];

  return (
    <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto border-b border-zinc-800/60">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#c59b27] font-semibold mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#f5d77f]" />
            <span>Navegação Rápida • Royal Arte e Joias</span>
          </div>
          <h2 className="font-['Cinzel'] text-2xl sm:text-3xl font-bold text-white">
            Explore por Departamento
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
        {items.map((item, idx) => (
          <div
            key={idx}
            onClick={item.action}
            className="group flex flex-col items-center text-center cursor-pointer p-3 rounded-2xl bg-[#0f111a]/80 border border-zinc-800/80 hover:border-[#c59b27]/60 hover:bg-[#141624] transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-xl hover:shadow-amber-500/10"
          >
            {/* Circle thumbnail with golden ring */}
            <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-full p-1 bg-gradient-to-tr from-[#8c6d15]/40 via-[#d4af37]/60 to-[#f5d77f]/40 group-hover:from-[#c59b27] group-hover:to-[#f5d77f] transition-all duration-300 mb-2.5 shadow-lg">
              <div className="w-full h-full rounded-full overflow-hidden bg-black flex items-center justify-center p-1">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-300"
                />
              </div>
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-[#c59b27] text-black text-[8px] font-black uppercase px-1.5 py-0.2 rounded-full whitespace-nowrap shadow-sm">
                {item.badge}
              </span>
            </div>

            <h4 className="text-xs font-bold text-zinc-100 group-hover:text-amber-300 transition-colors line-clamp-1">
              {item.title}
            </h4>
            <p className="text-[10px] text-zinc-400 mt-0.5 line-clamp-1 font-light">
              {item.subtitle}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
