import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Package, 
  Truck, 
  CheckCircle2, 
  Copy, 
  Check, 
  Search, 
  MapPin, 
  QrCode, 
  CreditCard,
  Building,
  Clock,
  User as UserIcon
} from 'lucide-react';
import { RoyalLogo } from './RoyalLogo';
import { ordersService } from '../services/ordersService';
import { Order, User } from '../types';

interface CustomerDashboardProps {
  onBackToStore: () => void;
  currentUser?: User | null;
  onOpenAuth?: () => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  onBackToStore,
  currentUser,
  onOpenAuth,
}) => {
  const [orders, setOrders] = useState<Order[]>(() => ordersService.getAll());
  const [searchCode, setSearchCode] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const unsub = ordersService.subscribe((list) => setOrders(list));
    return () => unsub();
  }, []);

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const displayedOrders = orders.filter((o) => {
    const cleanSearch = searchCode.trim().toLowerCase();
    if (cleanSearch) {
      return (
        o.orderNumber.toLowerCase().includes(cleanSearch) ||
        o.customer.email.toLowerCase().includes(cleanSearch) ||
        o.customer.phone.includes(cleanSearch) ||
        (o.trackingCode && o.trackingCode.toLowerCase().includes(cleanSearch))
      );
    }
    // If user is logged in and not searching, show user's orders first or all orders if none
    if (currentUser) {
      if (currentUser.role === 'admin') return true;
      return o.customer.email.toLowerCase() === currentUser.email.toLowerCase();
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#08090c] text-zinc-100 flex flex-col font-sans selection:bg-[#c59b27]/30">
      {/* Top Header */}
      <header className="bg-[#0b0c12] border-b border-white/10 sticky top-0 z-30">
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#c59b27] to-transparent" />
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToStore}
              className="h-8 px-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar à Loja</span>
            </button>
            <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-2">
              <RoyalLogo size="sm" />
              <span className="font-['Cinzel'] text-sm sm:text-base font-normal text-white tracking-[0.15em]">
                MEUS PEDIDOS & RASTREIO
              </span>
            </div>
          </div>

          <div>
            {currentUser ? (
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                <UserIcon className="w-3.5 h-3.5 text-[#c59b27]" />
                <span className="text-zinc-200">{currentUser.name}</span>
              </div>
            ) : onOpenAuth ? (
              <button
                onClick={onOpenAuth}
                className="text-xs text-[#c59b27] hover:underline cursor-pointer"
              >
                Entrar na minha conta
              </button>
            ) : null}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-10 w-full space-y-8">
        {/* Search Order Box */}
        <div className="p-6 bg-[#0e1017] border border-white/10 space-y-4 shadow-xl">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#c59b27]">
            <Search className="w-3.5 h-3.5" />
            <span>Consultar Pedido por Código ou E-mail</span>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Digite o código (ex: ROYAL-882194) ou seu e-mail..."
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              className="flex-1 bg-[#13141d] border border-white/10 px-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#c59b27] font-mono"
            />
            {searchCode && (
              <button
                onClick={() => setSearchCode('')}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-zinc-300 text-xs font-semibold"
              >
                Limpar
              </button>
            )}
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-['Cinzel'] text-white">
              Histórico de Pedidos ({displayedOrders.length})
            </h3>
            <span className="text-xs font-mono text-zinc-500">Atualizado em tempo real</span>
          </div>

          {displayedOrders.length === 0 ? (
            <div className="py-16 text-center space-y-3 bg-[#0e1017] border border-white/10 p-6">
              <Package className="w-10 h-10 text-zinc-600 mx-auto" />
              <p className="text-sm font-semibold text-zinc-300">Nenhum pedido localizado</p>
              <p className="text-xs text-zinc-500 max-w-sm mx-auto font-light">
                Verifique se o número do pedido foi digitado corretamente ou faça seu pedido através de nosso catálogo.
              </p>
            </div>
          ) : (
            displayedOrders.map((order) => (
              <div
                key={order.id}
                className="p-6 bg-[#0e1017] border border-white/10 space-y-5"
              >
                {/* Order Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div>
                    <div className="text-[10px] font-mono uppercase text-zinc-500">Número do Pedido</div>
                    <div className="text-base font-bold font-mono text-white flex items-center gap-2">
                      <span>#{order.orderNumber}</span>
                      <button
                        onClick={() => handleCopy(order.orderNumber, order.id)}
                        className="text-zinc-500 hover:text-white p-1 cursor-pointer"
                        title="Copiar código"
                      >
                        {copiedId === order.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-zinc-400 font-mono">
                      {new Date(order.createdAt).toLocaleDateString('pt-BR')}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono uppercase tracking-wider rounded ${
                      order.status === 'delivered' ? 'bg-emerald-950/80 border border-emerald-500/40 text-emerald-300' :
                      order.status === 'shipped' ? 'bg-blue-950/80 border border-blue-500/40 text-blue-300' :
                      order.status === 'preparing' ? 'bg-amber-950/80 border border-amber-500/40 text-amber-300' :
                      'bg-zinc-800 text-zinc-300'
                    }`}>
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{order.status === 'preparing' ? 'Em Preparo' : order.status === 'shipped' ? 'Enviado' : order.status === 'delivered' ? 'Entregue' : order.status}</span>
                    </span>
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-2">
                  <div className="text-[11px] font-mono uppercase text-zinc-400">
                    Itens Inclusos:
                  </div>
                  <div className="divide-y divide-white/5 bg-[#12141e] p-4 border border-white/5 space-y-2">
                    {order.items.map((it, i) => (
                      <div key={i} className="pt-2 first:pt-0 flex justify-between text-xs">
                        <span className="text-zinc-200">
                          {it.quantity}x {it.name}
                        </span>
                        <span className="font-mono text-[#c59b27] font-semibold">
                          {formatPrice(it.price * it.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Details breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="p-3 bg-[#12141e] border border-white/5 space-y-1">
                    <div className="text-zinc-500 flex items-center gap-1 text-[11px] font-mono uppercase">
                      <MapPin className="w-3.5 h-3.5 text-[#c59b27]" />
                      <span>Modalidade de Entrega:</span>
                    </div>
                    <div className="text-zinc-200 font-medium">
                      {order.deliveryMethod === 'pickup_liberty' ? 'Retirada no Shopping Liberty Mall (Asa Norte)' :
                       order.deliveryMethod === 'express_df' ? 'Motoboy Express DF' : 'Correios Sedex'}
                    </div>
                  </div>

                  <div className="p-3 bg-[#12141e] border border-white/5 space-y-1">
                    <div className="text-zinc-500 flex items-center gap-1 text-[11px] font-mono uppercase">
                      <QrCode className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Forma de Pagamento:</span>
                    </div>
                    <div className="text-zinc-200 font-medium uppercase font-mono">
                      {order.paymentMethod === 'pix' ? 'PIX (5% OFF Aplicado)' : order.paymentMethod}
                    </div>
                  </div>

                  <div className="p-3 bg-[#12141e] border border-white/5 space-y-1">
                    <div className="text-zinc-500 flex items-center gap-1 text-[11px] font-mono uppercase">
                      <Truck className="w-3.5 h-3.5 text-blue-400" />
                      <span>Rastreamento:</span>
                    </div>
                    <div className="text-zinc-200 font-mono">
                      {order.trackingCode ? (
                        <span className="text-emerald-400 font-bold">{order.trackingCode}</span>
                      ) : (
                        <span className="text-zinc-500 font-light">Disponível após o despacho</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Total */}
                <div className="pt-3 border-t border-white/10 flex justify-between items-center text-sm">
                  <span className="text-zinc-400 text-xs font-mono uppercase">Valor Total do Pedido:</span>
                  <span className="text-xl font-bold font-mono text-[#c59b27]">
                    {formatPrice(order.total)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
};
