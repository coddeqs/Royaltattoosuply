import React, { useState } from 'react';
import { X, ShoppingBag, MessageCircle, ShieldCheck, Check, Truck, Plus, Minus } from 'lucide-react';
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
    }, 700);
  };

  const whatsappMessage = encodeURIComponent(
    `Olá! Tenho interesse no produto *${product.name}* (${quantity}x) anunciado na Royal Arte e Joias. Poderia confirmar a disponibilidade para entrega no DF?`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#0a0c10] border border-white/10 shadow-2xl flex flex-col md:flex-row overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Image Showcase */}
        <div className="w-full md:w-1/2 bg-[#06070a] p-10 flex flex-col items-center justify-center relative border-b md:border-b-0 md:border-r border-white/10">
          <div className="absolute top-6 left-6">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#c59b27]">
              {product.brand}
            </span>
          </div>

          <div className="w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center p-4">
            <img
              src={product.image}
              alt={product.name}
              className="max-w-full max-h-full object-contain filter contrast-105"
            />
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-zinc-400 font-light">
            <ShieldCheck className="w-4 h-4 text-[#c59b27]" />
            <span>Produto Original Homologado com Registro Sanitário</span>
          </div>
        </div>

        {/* Right Column: Details & Order */}
        <div className="w-full md:w-1/2 p-8 sm:p-10 flex flex-col justify-between space-y-6">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#c59b27] block mb-2 font-medium">
              Royal Arte e Joias • Liberty Mall
            </span>
            <h2 className="text-xl sm:text-2xl font-normal text-white leading-snug font-['Cinzel'] tracking-wide">
              {product.name}
            </h2>

            {/* Price */}
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-bold text-white font-mono">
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
            <div className="mt-6">
              <h4 className="text-[11px] font-semibold text-zinc-300 uppercase tracking-widest mb-2 font-mono">
                Descrição
              </h4>
              <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Technical Specs */}
            <div className="mt-6 p-4 bg-[#0d0f15] border border-white/5 space-y-2 text-xs font-light">
              <div className="font-semibold text-zinc-200 uppercase tracking-widest text-[10px] mb-2 font-mono">
                Especificações Técnicas:
              </div>
              {product.specs.volume && (
                <div className="flex justify-between text-zinc-400">
                  <span>Volume / Quantidade:</span>
                  <span className="text-zinc-200 font-medium">{product.specs.volume}</span>
                </div>
              )}
              {product.specs.needleType && (
                <div className="flex justify-between text-zinc-400">
                  <span>Configuração de Agulha:</span>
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
                  <span className="text-[#c59b27] font-medium">{product.specs.anvisa}</span>
                </div>
              )}
              {product.specs.usage && (
                <div className="flex justify-between text-zinc-400">
                  <span>Aplicação:</span>
                  <span className="text-zinc-200 font-medium text-right max-w-[200px]">{product.specs.usage}</span>
                </div>
              )}
            </div>
          </div>

          {/* Action buttons & Quantity */}
          <div className="space-y-4 pt-6 border-t border-white/10">
            {/* Quantity */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                Quantidade
              </span>
              <div className="flex items-center border border-white/20 bg-zinc-900">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 py-1 text-sm font-bold font-mono text-white">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAdd}
                className="flex-1 py-3.5 px-6 bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                {addedAnimation ? (
                  <>
                    <Check className="w-4 h-4 text-black" />
                    <span>Adicionado à Sacola</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-black" />
                    <span>Adicionar à Sacola</span>
                  </>
                )}
              </button>

              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-6 bg-transparent hover:bg-white/10 text-white font-medium text-xs uppercase tracking-[0.2em] border border-white/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#c59b27]" />
                <span>Pedir no WhatsApp</span>
              </a>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-zinc-400 font-light">
              <Truck className="w-3.5 h-3.5 text-[#c59b27]" />
              <span>Retirada gratuita no Shopping Liberty Mall ou entrega express no DF</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
