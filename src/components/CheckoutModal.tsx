import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  QrCode, 
  CreditCard, 
  Truck, 
  MapPin, 
  Copy, 
  Check, 
  MessageCircle, 
  ShoppingBag, 
  ArrowLeft, 
  ShieldCheck,
  Building
} from 'lucide-react';
import { CartItem, HomePageConfig } from '../types';
import { ordersService } from '../services/ordersService';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onOrderCompleted: () => void;
  homeConfig: HomePageConfig;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  onOrderCompleted,
  homeConfig,
}) => {
  if (!isOpen) return null;

  // Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  
  // Delivery State
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'express_df' | 'sedex'>('pickup');
  const [cep, setCep] = useState('70077-900');
  const [street, setStreet] = useState('');
  const [number, setNumber] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [city, setCity] = useState('Brasília');
  const [state, setState] = useState('DF');
  const [notes, setNotes] = useState('');

  // Payment Method
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit' | 'whatsapp'>('pix');
  const [isCopied, setIsCopied] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderId, setOrderId] = useState('');

  // Calculations
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingCost = deliveryMethod === 'pickup' ? 0 : deliveryMethod === 'express_df' ? 20 : 35;
  const pixDiscount = paymentMethod === 'pix' ? subtotal * 0.05 : 0;
  const total = Math.max(0, subtotal - pixDiscount + shippingCost);

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const handleFinishOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) {
      alert('Por favor, preencha pelo menos Nome e WhatsApp para contato.');
      return;
    }

    const created = ordersService.createOrder({
      customer: {
        fullName,
        phone,
        email: email || 'cliente@royal.com.br',
        cpf,
        street,
        number,
        neighborhood,
        city,
        state,
        cep,
        deliveryMethod: deliveryMethod === 'pickup' ? 'pickup_liberty' : deliveryMethod === 'express_df' ? 'express_df' : 'correios_sedex',
        paymentMethod: paymentMethod === 'pix' ? 'pix' : paymentMethod === 'credit' ? 'credit_card' : 'whatsapp',
        notes
      },
      items: cart.map(i => ({
        id: i.product.id,
        name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
        brand: i.product.brand,
        image: i.product.image
      })),
      subtotal,
      discount: pixDiscount,
      shipping: shippingCost,
      total,
      status: paymentMethod === 'pix' ? 'paid' : 'pending',
      paymentMethod: paymentMethod === 'pix' ? 'pix' : paymentMethod === 'credit' ? 'credit_card' : 'whatsapp',
      deliveryMethod: deliveryMethod === 'pickup' ? 'pickup_liberty' : deliveryMethod === 'express_df' ? 'express_df' : 'correios_sedex',
      notes: notes || undefined
    });

    setOrderId(created.orderNumber);
    setOrderConfirmed(true);
    onOrderCompleted();
  };

  const handleCopyPix = () => {
    const pixKey = '7c26beee-4e8d-4015-a28d-652e124fc65f'; // Example Royal Supply Pix Key
    navigator.clipboard.writeText(pixKey);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
  };

  const buildWhatsAppOrderLink = () => {
    let msg = `*CONFIRMAÇÃO DE PEDIDO #${orderId || 'NOVO'}*\n\n`;
    msg += `*Cliente:* ${fullName}\n*Telefone:* ${phone}\n*E-mail:* ${email || 'Não informado'}\n\n`;
    msg += `*Forma de Entrega:* ${
      deliveryMethod === 'pickup'
        ? 'Retirada no Shopping Liberty Mall (Asa Norte)'
        : deliveryMethod === 'express_df'
        ? `Motoboy Express DF: ${street}, ${number} - ${neighborhood}, ${city}/${state}`
        : `Sedex: ${street}, ${number} - ${neighborhood}, ${city}/${state} (CEP: ${cep})`
    }\n\n`;
    msg += `*Forma de Pagamento:* ${
      paymentMethod === 'pix' ? 'PIX (com 5% OFF)' : paymentMethod === 'credit' ? 'Cartão de Crédito' : 'A Combinar no WhatsApp'
    }\n\n`;
    msg += `*ITENS DO PEDIDO:*\n`;
    cart.forEach((i, idx) => {
      msg += `- ${idx + 1}. ${i.product.name} (${i.quantity}x) = ${formatPrice(i.product.price * i.quantity)}\n`;
    });
    msg += `\n*TOTAL FINAL:* ${formatPrice(total)}`;
    if (notes) msg += `\n*Observações:* ${notes}`;

    return `https://wa.me/${homeConfig.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl bg-[#0f111a] border border-[#c59b27]/30 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[95vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-4 sm:p-6 border-b border-zinc-800/80 bg-[#121422] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full p-0.5 bg-gradient-to-tr from-[#8c6d15] to-[#f5d77f]">
              <img src="/royal_logo.png" alt="Logo" className="w-full h-full rounded-full object-cover" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white font-['Cinzel'] tracking-wide">
                Finalizar Pedido • Royal Tattoo Supply
              </h2>
              <p className="text-xs text-zinc-400">
                Ambiente 100% Seguro • Liberty Mall Asa Norte, Brasília
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {orderConfirmed ? (
            /* Confirmation Screen */
            <div className="py-8 text-center space-y-6 max-w-lg mx-auto">
              <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#c59b27] font-semibold">
                  Pedido Registrado com Sucesso
                </span>
                <h3 className="text-2xl font-black text-white font-['Cinzel'] mt-1">
                  Código: #{orderId}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 mt-2">
                  Obrigado, <strong className="text-amber-200">{fullName}</strong>! Seu pedido foi encaminhado para a equipe da Royal Supply.
                </p>
              </div>

              {/* PIX instructions if selected */}
              {paymentMethod === 'pix' && (
                <div className="p-4 rounded-2xl bg-[#141624] border border-[#c59b27]/30 text-left space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-300 uppercase">
                    <QrCode className="w-4 h-4" />
                    <span>Pagamento Instantâneo via PIX (5% OFF Aplicado)</span>
                  </div>
                  <div className="text-xs text-zinc-300">
                    Valor com desconto: <strong className="text-emerald-400 font-mono text-sm">{formatPrice(total)}</strong>
                  </div>
                  <div className="flex items-center gap-2 bg-black/60 p-2.5 rounded-xl border border-zinc-800 text-xs font-mono text-zinc-400 overflow-x-auto">
                    <span className="truncate flex-1">7c26beee-4e8d-4015-a28d-652e124fc65f</span>
                    <button
                      onClick={handleCopyPix}
                      className="px-3 py-1 bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold rounded-lg flex items-center gap-1 transition-all"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{isCopied ? 'Copiado!' : 'Copiar'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Delivery info */}
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs text-zinc-400 text-left space-y-1">
                <div className="font-bold text-zinc-200">
                  {deliveryMethod === 'pickup' ? '📍 Retirada no Local:' : '🚚 Envio Agendado:'}
                </div>
                <div>
                  {deliveryMethod === 'pickup'
                    ? 'Shopping Liberty Mall, Asa Norte, Royal Tattoo Studio. Horário: 09h às 21h.'
                    : `${street}, ${number} - ${neighborhood}, ${city}/${state}`}
                </div>
              </div>

              {/* WhatsApp Action */}
              <div className="space-y-3 pt-2">
                <a
                  href={buildWhatsAppOrderLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-emerald-600/20 transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Confirmar Pedido no WhatsApp da Loja</span>
                </a>

                <button
                  onClick={onClose}
                  className="text-xs text-zinc-400 hover:text-white transition-colors"
                >
                  Voltar à Loja
                </button>
              </div>
            </div>
          ) : (
            /* Checkout Form */
            <form onSubmit={handleFinishOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Form Steps (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                {/* 1. Identification */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#131522] border border-zinc-800 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-[10px]">
                      1
                    </span>
                    <span>Dados do Cliente & Contato</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="space-y-1">
                      <label className="text-zinc-400 font-medium">Nome Completo *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: João da Silva"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-[#0a0c12] border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-zinc-400 font-medium">WhatsApp / Telefone *</label>
                      <input
                        type="text"
                        required
                        placeholder="(61) 99999-9999"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#0a0c12] border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-zinc-400 font-medium">E-mail (opcional)</label>
                      <input
                        type="email"
                        placeholder="joao@estudio.com.br"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#0a0c12] border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-zinc-400 font-medium">CPF (p/ Nota Fiscal)</label>
                      <input
                        type="text"
                        placeholder="000.000.000-00"
                        value={cpf}
                        onChange={(e) => setCpf(e.target.value)}
                        className="w-full bg-[#0a0c12] border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Delivery Options */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#131522] border border-zinc-800 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-[10px]">
                      2
                    </span>
                    <span>Forma de Entrega / Retirada</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('pickup')}
                      className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                        deliveryMethod === 'pickup'
                          ? 'bg-[#c59b27]/15 border-[#c59b27] text-white shadow-md'
                          : 'bg-[#0a0c12] border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <Building className="w-4 h-4 text-amber-400" />
                        <span className="text-[10px] uppercase font-bold text-emerald-400">Grátis</span>
                      </div>
                      <div className="mt-2 font-bold text-zinc-200">Retirada Liberty Mall</div>
                      <div className="text-[10px] text-zinc-400">Asa Norte • Pronto em 30 min</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('express_df')}
                      className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                        deliveryMethod === 'express_df'
                          ? 'bg-[#c59b27]/15 border-[#c59b27] text-white shadow-md'
                          : 'bg-[#0a0c12] border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <Truck className="w-4 h-4 text-amber-400" />
                        <span className="text-[10px] uppercase font-bold text-amber-300">R$ 20,00</span>
                      </div>
                      <div className="mt-2 font-bold text-zinc-200">Motoboy Express DF</div>
                      <div className="text-[10px] text-zinc-400">Entrega no mesmo dia útil</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('sedex')}
                      className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                        deliveryMethod === 'sedex'
                          ? 'bg-[#c59b27]/15 border-[#c59b27] text-white shadow-md'
                          : 'bg-[#0a0c12] border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <MapPin className="w-4 h-4 text-amber-400" />
                        <span className="text-[10px] uppercase font-bold text-zinc-300">R$ 35,00</span>
                      </div>
                      <div className="mt-2 font-bold text-zinc-200">Sedex Brasil</div>
                      <div className="text-[10px] text-zinc-400">Envio para outros estados</div>
                    </button>
                  </div>

                  {deliveryMethod !== 'pickup' && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 text-xs">
                      <div className="space-y-1">
                        <label className="text-zinc-400">CEP</label>
                        <input
                          type="text"
                          value={cep}
                          onChange={(e) => setCep(e.target.value)}
                          className="w-full bg-[#0a0c12] border border-zinc-800 rounded-xl px-3 py-2 text-zinc-100"
                        />
                      </div>
                      <div className="sm:col-span-2 space-y-1">
                        <label className="text-zinc-400">Endereço (Rua, Quadra, Bloco)</label>
                        <input
                          type="text"
                          placeholder="Ex: CLN 205 Bloco C"
                          value={street}
                          onChange={(e) => setStreet(e.target.value)}
                          className="w-full bg-[#0a0c12] border border-zinc-800 rounded-xl px-3 py-2 text-zinc-100"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-zinc-400">Número / Sala</label>
                        <input
                          type="text"
                          placeholder="Ex: Sala 102"
                          value={number}
                          onChange={(e) => setNumber(e.target.value)}
                          className="w-full bg-[#0a0c12] border border-zinc-800 rounded-xl px-3 py-2 text-zinc-100"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-zinc-400">Bairro</label>
                        <input
                          type="text"
                          placeholder="Ex: Asa Norte"
                          value={neighborhood}
                          onChange={(e) => setNeighborhood(e.target.value)}
                          className="w-full bg-[#0a0c12] border border-zinc-800 rounded-xl px-3 py-2 text-zinc-100"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-zinc-400">Cidade / UF</label>
                        <input
                          type="text"
                          value={`${city} - ${state}`}
                          readOnly
                          className="w-full bg-[#0a0c12]/50 border border-zinc-800 rounded-xl px-3 py-2 text-zinc-400"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. Payment Method */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#131522] border border-zinc-800 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-[10px]">
                      3
                    </span>
                    <span>Método de Pagamento</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('pix')}
                      className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                        paymentMethod === 'pix'
                          ? 'bg-emerald-950/40 border-emerald-500/60 text-white'
                          : 'bg-[#0a0c12] border-zinc-800 text-zinc-400'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <QrCode className="w-4 h-4 text-emerald-400" />
                        <span className="text-[10px] font-bold text-emerald-400">5% OFF</span>
                      </div>
                      <div className="mt-2 font-bold text-zinc-200">PIX Imediato</div>
                      <div className="text-[10px] text-zinc-400">Aprovação em segundos</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('credit')}
                      className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                        paymentMethod === 'credit'
                          ? 'bg-[#c59b27]/15 border-[#c59b27] text-white'
                          : 'bg-[#0a0c12] border-zinc-800 text-zinc-400'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <CreditCard className="w-4 h-4 text-amber-400" />
                        <span className="text-[10px] font-bold text-zinc-400">Até 12x</span>
                      </div>
                      <div className="mt-2 font-bold text-zinc-200">Cartão de Crédito</div>
                      <div className="text-[10px] text-zinc-400">3x sem juros</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('whatsapp')}
                      className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                        paymentMethod === 'whatsapp'
                          ? 'bg-[#c59b27]/15 border-[#c59b27] text-white'
                          : 'bg-[#0a0c12] border-zinc-800 text-zinc-400'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <MessageCircle className="w-4 h-4 text-emerald-400" />
                        <span className="text-[10px] font-bold text-zinc-400">Suporte</span>
                      </div>
                      <div className="mt-2 font-bold text-zinc-200">Tratar no WhatsApp</div>
                      <div className="text-[10px] text-zinc-400">Falar com atendente</div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Order Summary (5 cols) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-[#131522] border border-zinc-800 space-y-4 sticky top-4">
                  <h4 className="text-xs font-bold text-zinc-200 uppercase tracking-wider flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-[#c59b27]" />
                    <span>Resumo do Pedido ({cart.length} itens)</span>
                  </h4>

                  {/* Items Mini List */}
                  <div className="max-h-48 overflow-y-auto space-y-2 pr-1 divide-y divide-zinc-800/60">
                    {cart.map((item) => (
                      <div key={item.product.id} className="pt-2 first:pt-0 flex items-center justify-between text-xs">
                        <div className="flex-1 pr-2">
                          <div className="text-zinc-200 font-medium truncate">{item.product.name}</div>
                          <div className="text-zinc-500 font-mono text-[10px]">
                            {item.quantity}x • {item.product.brand}
                          </div>
                        </div>
                        <div className="font-mono font-bold text-amber-200">
                          {formatPrice(item.product.price * item.quantity)}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Financial breakdown */}
                  <div className="pt-3 border-t border-zinc-800/80 space-y-1.5 text-xs text-zinc-400">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span className="text-zinc-200 font-mono">{formatPrice(subtotal)}</span>
                    </div>

                    {pixDiscount > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Desconto PIX (5%):</span>
                        <span className="font-mono">-{formatPrice(pixDiscount)}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span>Frete / Entrega:</span>
                      <span className="text-zinc-200 font-mono">
                        {shippingCost === 0 ? 'Grátis (Retirada)' : formatPrice(shippingCost)}
                      </span>
                    </div>

                    <div className="pt-3 border-t border-zinc-800 flex justify-between text-sm sm:text-base font-extrabold text-white">
                      <span className="font-['Cinzel'] tracking-wide">Total a Pagar:</span>
                      <span className="text-amber-200 font-mono text-lg">{formatPrice(total)}</span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 px-4 rounded-xl bg-gradient-to-r from-[#c59b27] via-[#d4af37] to-[#e4c055] hover:from-[#d4af37] hover:to-[#f0c955] text-black font-extrabold text-xs uppercase tracking-wider shadow-xl shadow-amber-500/20 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Concluir Pedido com Segurança</span>
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-500 pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Seus dados estão protegidos sob criptografia SSL</span>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
