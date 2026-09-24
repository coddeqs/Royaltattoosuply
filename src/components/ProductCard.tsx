import React from 'react';
import { Eye, ShoppingBag } from 'lucide-react';
import { ProductItem } from '../types';

interface ProductCardProps {
  product: ProductItem;
  onSelect: (product: ProductItem) => void;
  onAddToCart: (product: ProductItem) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onAddToCart,
}) => {
  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const installments = (product.price / 3).toFixed(2).replace('.', ',');

  return (
    <div className="group flex flex-col justify-between bg-[#0b0c10] border border-white/5 hover:border-white/20 transition-all duration-300">
      {/* Image Container with Wix-style zoom */}
      <div 
        onClick={() => onSelect(product)}
        className="wix-img-container w-full aspect-square bg-[#06070a] flex items-center justify-center p-6 cursor-pointer relative border-b border-white/5"
      >
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full object-contain filter contrast-105 group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />

        {/* Quick View Hover Tag */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
          <span className="px-4 py-2 bg-black/90 border border-white/20 text-white text-[10px] uppercase tracking-[0.2em] font-medium">
            Ver Detalhes
          </span>
        </div>
      </div>

      {/* Info Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[10px] font-mono tracking-widest uppercase text-[#c59b27] block mb-1">
            {product.brand}
          </span>
          <h3 
            onClick={() => onSelect(product)}
            className="text-xs sm:text-sm font-medium text-white group-hover:text-[#c59b27] transition-colors cursor-pointer line-clamp-2 leading-relaxed mb-2"
          >
            {product.name}
          </h3>
        </div>

        <div className="pt-4 border-t border-white/5 mt-auto">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-base sm:text-lg font-bold text-white font-mono">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-zinc-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <div className="text-[10px] text-zinc-400 font-mono mb-4">
            3x de R$ {installments} sem juros
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onAddToCart(product)}
              className="flex-1 py-2.5 px-3 bg-white hover:bg-zinc-200 text-black font-semibold text-[11px] uppercase tracking-[0.15em] transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Adicionar</span>
            </button>

            <button
              onClick={() => onSelect(product)}
              className="p-2.5 border border-white/15 hover:border-white text-zinc-300 hover:text-white transition-all cursor-pointer"
              title="Detalhes"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
