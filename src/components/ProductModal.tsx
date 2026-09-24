import React, { useState } from 'react';
import { X, ShoppingBag, MessageCircle, ShieldCheck, Check, Truck, Sparkles, Plus, Minus } from 'lucide-react';
import { ProductItem } from '../types';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onAddToCart: (product: ProductItem, quantity: number) => void;
  whatsappNumber: string;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
  whatsappNumber,
}) => {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const [addedAnimation, setAddedAnimation] = useState(false);

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAddedAnimation(true);
    setTimeout(() => {
      setAddedAnimation(false);
      onClose();
    }, 800);
  };

  const whatsappMessage = encodeURIComponent(
    `Olá! Tenho interesse no produto *${product.name}* (${quantity}x) anunciado na Royal Tattoo Supply. Poderia me confirmar a disponibilidade para entrega no DF?`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#10121b] border border-[#c59b27]/30 rounded-3xl shadow-2xl shadow-black/80 flex flex-col md:flex-row overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-zinc-900/90 border border-zinc-700 text-zinc-300 hover:text-white hover:border-amber-400 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Image Showcase */}
        <div className="w-full md:w-1/2 bg-[#090a0f] p-8 flex flex-col items-center justify-center relative border-b md:border-b-0 md:border-r border-zinc-800/80">
          <div className="absolute top-4 left-4 flex flex-col gap-1">
            <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-zinc-900 border border-zinc-700 text-amber-300">
              {product.brand}
            </span>
            {product.badge && (
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#c59b27]/25 text-amber-200 border border-[#c59b27]/40">
                {product.badge}
              </span>
            )}
          </div>

          <div className="w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center p-4">
            <img
              src={product.image}
              alt={product.name}
              className="max-w-full max-h-full object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.8)]"
            />
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-emerald-400 font-medium">
            <ShieldCheck className="w-4 h-4" />
            <span>Produto 100% Original • Lote e Validade Ativos</span>
          </div>
        </div>

        {/* Right Column: Details & Order */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#c59b27] mb-1">
              Royal Supply Brasília • Asa Norte
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-tight font-['Cinzel']">
              {product.name}
            </h2>

            {/* Price block */}
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl font-black text-amber-200 font-mono">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm text-zinc-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <div className="text-xs text-zinc-400 font-mono mt-1">
              ou 3x de {formatPrice(product.price / 3)} sem juros no cartão
            </div>

            {/* Description */}
            <div className="mt-5">
              <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1.5">
                Descrição do Produto
              </h4>
              <p className="text-xs sm:text-sm text-zinc-300/90 leading-relaxed font-light">
                {product.description}
              </p>
            </div>

            {/* Technical Specs */}
            <div className="mt-5 p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-2 text-xs">
              <div className="font-bold text-zinc-200 uppercase tracking-wide text-[11px] mb-1">
                Ficha Técnica & Procedência:
              </div>
              {product.specs.volume && (
                <div className="flex justify-between text-zinc-400">
                  <span>Volume / Quantidade:</span>
                  <span className="text-zinc-200 font-medium">{product.specs.volume}</span>
                </div>
              )}
              {product.specs.needleType && (
                <div className="flex justify-between text-zinc-400">
                  <span>Tipo de Agulha / Configuração:</span>
                  <span className="text-zinc-200 font-medium">{product.specs.needleType}</span>
                </div>
              )}
              {product.specs.material && (
                <div className="flex justify-between text-zinc-400">
                  <span>Material:</span>
                  <span className="text-zinc-200 font-medium">{product.specs.material}</span>
                </div>
              )}
              {product.specs.anvisa && (
                <div className="flex justify-between text-zinc-400">
                  <span>Regulamentação:</span>
                  <span className="text-emerald-400 font-medium">{product.specs.anvisa}</span>
                </div>
              )}
              {product.specs.usage && (
                <div className="flex justify-between text-zinc-400">
                  <span>Indicação de Uso:</span>
                  <span className="text-zinc-200 font-medium text-right max-w-[200px]">{product.specs.usage}</span>
                </div>
              )}
            </div>
          </div>

          {/* Action buttons & Quantity */}
          <div className="space-y-4 pt-4 border-t border-zinc-800/80">
            {/* Quantity Selector */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                Quantidade
              </span>
              <div className="flex items-center border border-zinc-700 bg-zinc-900 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 py-1 text-sm font-bold font-mono text-zinc-100">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAdd}
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#c59b27] via-[#d4af37] to-[#e4c055] text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 active:scale-95 transition-all"
              >
                {addedAnimation ? (
                  <>
                    <Check className="w-4 h-4 text-black" />
                    <span>Adicionado!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-black" />
                    <span>Adicionar ao Carrinho</span>
                  </>
                )}
              </button>

              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Pedir no WhatsApp</span>
              </a>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-zinc-400">
              <Truck className="w-3.5 h-3.5 text-[#c59b27]" />
              <span>Retirada grátis no Shopping Liberty Mall ou entrega express no DF</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
