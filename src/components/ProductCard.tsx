import React from 'react';
import { ShoppingBag, Eye, CheckCircle, Sparkles } from 'lucide-react';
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
    <div className="group relative bg-[#10121a] hover:bg-[#141724] border border-zinc-800/80 hover:border-[#c59b27]/50 rounded-2xl p-4 flex flex-col justify-between transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-amber-500/10 hover:-translate-y-1">
      {/* Top Badges */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400 group-hover:text-amber-300 group-hover:border-amber-500/30 transition-colors">
          {product.brand}
        </span>
        {product.badge && (
          <span className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#c59b27]/20 border border-[#c59b27]/40 text-amber-300 flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5" />
            {product.badge}
          </span>
        )}
      </div>

      {/* Image Container */}
      <div 
        onClick={() => onSelect(product)}
        className="relative w-full aspect-square bg-[#0b0c12] rounded-xl overflow-hidden mb-4 flex items-center justify-center cursor-pointer p-4 border border-zinc-800/40 group-hover:border-amber-500/20 transition-all"
      >
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full object-contain filter group-hover:scale-108 transition-transform duration-500"
          loading="lazy"
        />

        {/* Hover Quick View Overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 backdrop-blur-[2px]">
          <span className="px-3.5 py-1.5 rounded-full bg-black/80 border border-amber-400/50 text-amber-300 text-xs font-medium flex items-center gap-1.5 shadow-xl">
            <Eye className="w-3.5 h-3.5" />
            Ver Detalhes
          </span>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 
            onClick={() => onSelect(product)}
            className="text-sm font-semibold text-zinc-100 group-hover:text-amber-300 transition-colors cursor-pointer line-clamp-2 leading-snug mb-1.5"
            title={product.name}
          >
            {product.name}
          </h3>
          <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed mb-3 font-light">
            {product.description}
          </p>
        </div>

        {/* Price & Actions */}
        <div className="pt-3 border-t border-zinc-800/60 mt-auto">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-lg font-extrabold text-amber-200 font-mono tracking-tight">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-zinc-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <div className="text-[10px] text-zinc-400 font-mono mb-3">
            ou 3x de R$ {installments} sem juros
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onAddToCart(product)}
              className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-[#c59b27] to-[#d4af37] hover:from-[#d4af37] hover:to-[#e8c659] text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/10 active:scale-95 transition-all"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Comprar</span>
            </button>

            <button
              onClick={() => onSelect(product)}
              className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-amber-400/30 text-zinc-300 hover:text-amber-300 transition-all"
              title="Visualizar especificações"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5 mt-2.5 text-[10px] text-emerald-400 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <span>Em estoque para envio imediato</span>
          </div>
        </div>
      </div>
    </div>
  );
};
