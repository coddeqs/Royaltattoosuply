import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Tag, 
  Truck, 
  Check, 
  MessageCircle,
  MapPin
} from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: () => void;
  whatsappNumber: string;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout,
  whatsappNumber,
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [deliveryOption, setDeliveryOption] = useState<'pickup' | 'motoboy' | 'sedex'>('pickup');

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  
  const deliveryCost = deliveryOption === 'pickup' ? 0 : deliveryOption === 'motoboy' ? 20 : 35;
  const grandTotal = Math.max(0, subtotal - discountAmount + deliveryCost);

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'ROYAL10') {
      setDiscountPercent(10);
      setCouponApplied(true);
    } else if (couponCode.trim().toUpperCase() === 'TATTOO5') {
      setDiscountPercent(5);
      setCouponApplied(true);
    } else {
      alert('Cupom inválido. Tente ROYAL10 para 10% de desconto!');
    }
  };

  const buildWhatsAppCartMessage = () => {
    let msg = `*NOVO PEDIDO - ROYAL TATTOO SUPPLY*\n\n`;
    cart.forEach((item, idx) => {
      msg += `${idx + 1}. ${item.product.name}\n   Qtd: ${item.quantity}x | Valor: ${formatPrice(item.product.price * item.quantity)}\n`;
    });
    msg += `\n*Subtotal:* ${formatPrice(subtotal)}`;
    if (discountAmount > 0) {
      msg += `\n*Desconto:* -${formatPrice(discountAmount)} (${discountPercent}%)`;
    }
    msg += `\n*Entrega:* ${deliveryOption === 'pickup' ? 'Retirada no Liberty Mall (Grátis)' : deliveryOption === 'motoboy' ? 'Motoboy Express DF (R$ 20)' : 'Sedex (R$ 35)'}`;
    msg += `\n*TOTAL:* ${formatPrice(grandTotal)}\n\nPor favor, gostaria de confirmar os detalhes do pagamento e envio!`;
    return encodeURIComponent(msg);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="w-full max-w-md bg-[#0e1017] border-l border-[#c59b27]/30 h-full flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-zinc-800/80 flex items-center justify-between bg-[#11131c]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-['Cinzel'] tracking-wide">
                Seu Carrinho
              </h3>
              <p className="text-xs text-zinc-400">
                {cart.length} {cart.length === 1 ? 'item adicionado' : 'itens adicionados'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content: Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 text-zinc-500">
              <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800">
                <ShoppingBag className="w-8 h-8 text-zinc-600" />
              </div>
              <div>
                <p className="text-base font-semibold text-zinc-300">Seu carrinho está vazio</p>
                <p className="text-xs text-zinc-500 mt-1 max-w-[240px]">
                  Explore nosso catálogo e equipe sua bancada com os melhores materiais do mercado.
                </p>
              </div>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold uppercase tracking-wider transition-all"
              >
                Voltar às Compras
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="p-3.5 rounded-2xl bg-[#141622] border border-zinc-800/80 flex gap-3.5 relative group hover:border-[#c59b27]/30 transition-all"
                >
                  {/* Thumbnail */}
                  <div className="w-16 h-16 bg-[#0a0c12] rounded-xl flex items-center justify-center p-2 flex-shrink-0 border border-zinc-800">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-[10px] font-mono uppercase text-zinc-500">
                          {item.product.brand}
                        </span>
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-zinc-500 hover:text-red-400 transition-colors p-1"
                          title="Remover do carrinho"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <h4 className="text-xs font-semibold text-zinc-200 line-clamp-1">
                        {item.product.name}
                      </h4>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm font-bold text-amber-200 font-mono">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>

                      {/* Quantity controls */}
                      <div className="flex items-center bg-zinc-900 border border-zinc-700 rounded-lg overflow-hidden">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2 py-1 text-zinc-400 hover:text-white transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold font-mono text-zinc-200">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2 py-1 text-zinc-400 hover:text-white transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Delivery Simulator */}
              <div className="mt-4 p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800 space-y-2">
                <div className="text-[11px] font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#c59b27]" />
                  <span>Opções de Entrega & Retirada:</span>
                </div>
                
                <div className="space-y-1.5 text-xs">
                  <label className={`flex items-center justify-between p-2 rounded-lg cursor-pointer border transition-all ${
                    deliveryOption === 'pickup' ? 'bg-[#c59b27]/10 border-[#c59b27] text-amber-200' : 'bg-zinc-900 border-zinc-800 text-zinc-300'
                  }`}>
                    <div className="flex items-center gap-2">
                      <input 
                        type="radio" 
                        name="delivery" 
                        checked={deliveryOption === 'pickup'} 
                        onChange={() => setDeliveryOption('pickup')} 
                        className="accent-amber-400"
                      />
                      <span>Retirada no Liberty Mall (Asa Norte)</span>
                    </div>
                    <span className="font-bold text-emerald-400 uppercase text-[10px]">Grátis</span>
                  </label>

                  <label className={`flex items-center justify-between p-2 rounded-lg cursor-pointer border transition-all ${
                    deliveryOption === 'motoboy' ? 'bg-[#c59b27]/10 border-[#c59b27] text-amber-200' : 'bg-zinc-900 border-zinc-800 text-zinc-300'
                  }`}>
                    <div className="flex items-center gap-2">
                      <input 
                        type="radio" 
                        name="delivery" 
                        checked={deliveryOption === 'motoboy'} 
                        onChange={() => setDeliveryOption('motoboy')} 
                        className="accent-amber-400"
                      />
                      <span>Motoboy Express DF (Mesmo Dia)</span>
                    </div>
                    <span className="font-bold font-mono">R$ 20,00</span>
                  </label>

                  <label className={`flex items-center justify-between p-2 rounded-lg cursor-pointer border transition-all ${
                    deliveryOption === 'sedex' ? 'bg-[#c59b27]/10 border-[#c59b27] text-amber-200' : 'bg-zinc-900 border-zinc-800 text-zinc-300'
                  }`}>
                    <div className="flex items-center gap-2">
                      <input 
                        type="radio" 
                        name="delivery" 
                        checked={deliveryOption === 'sedex'} 
                        onChange={() => setDeliveryOption('sedex')} 
                        className="accent-amber-400"
                      />
                      <span>Sedex Brasil (2 a 4 dias)</span>
                    </div>
                    <span className="font-bold font-mono">R$ 35,00</span>
                  </label>
                </div>
              </div>

              {/* Promo Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Cupom (ex: ROYAL10)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="w-full bg-[#131520] border border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-xs text-zinc-200 uppercase focus:outline-none focus:border-amber-400"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold rounded-xl transition-all"
                >
                  Aplicar
                </button>
              </form>

              {couponApplied && (
                <div className="text-[11px] text-emerald-400 flex items-center gap-1.5 px-2">
                  <Check className="w-3.5 h-3.5" />
                  <span>Cupom aplicado com sucesso: {discountPercent}% OFF!</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer: Totals & CTAs */}
        {cart.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-zinc-800/80 bg-[#11131c] space-y-3">
            <div className="space-y-1.5 text-xs text-zinc-400">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="text-zinc-200 font-mono font-medium">{formatPrice(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Desconto ({discountPercent}%):</span>
                  <span className="font-mono font-medium">-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Entrega:</span>
                <span className="text-zinc-200 font-mono font-medium">
                  {deliveryCost === 0 ? 'Grátis (Retirada)' : formatPrice(deliveryCost)}
                </span>
              </div>
              <div className="pt-2 border-t border-zinc-800 flex justify-between text-base font-bold text-white">
                <span className="font-['Cinzel'] tracking-wide">Total Estimado:</span>
                <span className="text-amber-200 font-mono text-lg">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="space-y-2 pt-2">
              <button
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#c59b27] via-[#d4af37] to-[#e4c055] hover:from-[#d4af37] hover:to-[#f0c955] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-amber-500/20 active:scale-95 transition-all"
              >
                <span>Avançar para o Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/${whatsappNumber}?text=${buildWhatsAppCartMessage()}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-emerald-400 font-semibold text-xs uppercase tracking-wider border border-zinc-800 flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Finalizar via WhatsApp Direto</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
