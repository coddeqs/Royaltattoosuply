import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ArrowLeft, 
  Package, 
  Clock, 
  Truck, 
  CheckCircle2, 
  Copy, 
  Check, 
  Search, 
  ShoppingBag,
  MapPin,
  QrCode,
  CreditCard,
  Building
} from 'lucide-react';
import { RoyalLogo } from './RoyalLogo';

interface CustomerDashboardProps {
  onBackToStore: () => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  onBackToStore,
}) => {
  const [searchCode, setSearchCode] = useState('');
  const [searched, setSearched] = useState(false);
  const [copied, setCopied] = useState(false);

  // Simulated order database in localStorage
  const savedOrders = (() => {
    try {
      const data = localStorage.getItem('royal_customer_orders');
      return data ? JSON.parse(data) : [
        {
          id: 'ROYAL-782419',
          date: '24/09/2026',
          status: 'Pronto para Retirada no Liberty Mall',
          statusCode: 'ready',
          items: [
            { name: 'Tinta Dynamic Triple Black 240ml', quantity: 1, price: 450.00 },
            { name: 'Cartucho Arkham Precision', quantity: 5, price: 50.00 },
            { name: 'Vaselina Reilly Tattoo 500g', quantity: 1, price: 60.00 }
          ],
          subtotal: 560.00,
          discount: 28.00,
          shipping: 0,
          total: 532.00,
          delivery: 'Retirada no Shopping Liberty Mall - Asa Norte',
          payment: 'PIX (Aprovado)'
        }
      ];
    } catch {
      return [];
    }
  })();

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const displayedOrders = searchCode.trim()
    ? savedOrders.filter((o: any) => o.id.toLowerCase().includes(searchCode.trim().toLowerCase()))
    : savedOrders;

  return (
    <div className="min-h-screen bg-[#090a0f] text-zinc-100 flex flex-col">
      {/* Top Header */}
      <header className="bg-[#0e1017] border-b border-zinc-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToStore}
              className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 transition-colors flex items-center gap-1.5 text-xs font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar à Loja</span>
            </button>
            <div className="flex items-center gap-2">
              <RoyalLogo size="sm" />
              <span className="font-['Cinzel'] text-sm sm:text-base font-bold text-white tracking-wide">
                Meus Pedidos & Rastreio
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-10 w-full space-y-8">
        {/* Search Order Box */}
        <div className="p-6 rounded-3xl bg-[#11131e] border border-zinc-800 space-y-4 shadow-xl">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#c59b27] font-semibold">
            <Search className="w-4 h-4" />
            <span>Consultar Pedido por Código</span>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Digite o código (ex: ROYAL-782419)..."
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              className="flex-1 bg-[#161826] border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-400 font-mono"
            />
            {searchCode && (
              <button
                onClick={() => setSearchCode('')}
                className="px-4 py-2.5 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-semibold"
              >
                Limpar
              </button>
            )}
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          <h3 className="text-base font-bold font-['Cinzel'] text-white">
            Histórico de Pedidos ({displayedOrders.length})
          </h3>

          {displayedOrders.length === 0 ? (
            <div className="py-16 text-center space-y-3 bg-[#11131e] rounded-3xl border border-zinc-800 p-6">
              <Package className="w-12 h-12 text-zinc-600 mx-auto" />
              <p className="text-sm font-semibold text-zinc-300">Nenhum pedido encontrado</p>
              <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                Verifique se o código foi digitado corretamente ou faça um novo pedido no catálogo.
              </p>
            </div>
          ) : (
            displayedOrders.map((order: any) => (
              <div
                key={order.id}
                className="p-6 rounded-3xl bg-[#121422] border border-[#c59b27]/30 shadow-xl space-y-5"
              >
                {/* Order Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-800">
                  <div>
                    <div className="text-xs font-mono uppercase text-zinc-400">Código do Pedido</div>
                    <div className="text-base font-extrabold font-mono text-amber-300 flex items-center gap-2">
                      <span>#{order.id}</span>
                      <button
                        onClick={() => handleCopy(order.id)}
                        className="text-zinc-500 hover:text-white p-1"
                        title="Copiar código"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{order.status}</span>
                    </span>
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-2">
                  <div className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
                    Itens Inclusos:
                  </div>
                  <div className="divide-y divide-zinc-800/80 bg-zinc-900/50 rounded-2xl p-4 border border-zinc-800/80 space-y-2">
                    {order.items.map((it: any, i: number) => (
                      <div key={i} className="pt-2 first:pt-0 flex justify-between text-xs">
                        <span className="text-zinc-200">
                          {it.quantity}x {it.name}
                        </span>
                        <span className="font-mono text-amber-200 font-bold">
                          {formatPrice(it.price * it.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Details breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                    <div className="text-zinc-500 flex items-center gap-1 font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-[#c59b27]" />
                      <span>Endereço / Retirada:</span>
                    </div>
                    <div className="text-zinc-200 font-medium">{order.delivery}</div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                    <div className="text-zinc-500 flex items-center gap-1 font-semibold">
                      <QrCode className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Forma de Pagamento:</span>
                    </div>
                    <div className="text-zinc-200 font-medium">{order.payment}</div>
                  </div>
                </div>

                {/* Total */}
                <div className="pt-3 border-t border-zinc-800 flex justify-between items-center text-sm">
                  <span className="text-zinc-400">Total Pago:</span>
                  <span className="text-xl font-extrabold font-mono text-amber-200">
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
