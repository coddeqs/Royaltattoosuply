import React, { useState, useEffect, useMemo } from 'react';
import { 
  Package, 
  PlusCircle, 
  Sliders, 
  ShieldCheck, 
  Search, 
  X, 
  Check, 
  Edit3, 
  Trash2, 
  Star, 
  ArrowLeft, 
  LogOut, 
  Plus, 
  CheckCircle2, 
  AlertTriangle, 
  DollarSign, 
  Truck, 
  FileText, 
  Eye, 
  Copy, 
  Users, 
  Shield, 
  User as UserIcon, 
  ShoppingBag, 
  Globe, 
  Phone,
  Mail,
  MapPin,
  Settings,
  RefreshCw,
  ExternalLink
} from 'lucide-react';
import { ProductItem, ProductCategory, HomePageConfig, User, Order, OrderStatus } from '../types';
import { productsService } from '../services/productsService';
import { ordersService } from '../services/ordersService';
import { authService } from '../services/authService';
import { RoyalLogo } from './RoyalLogo';

interface AdminPanelProps {
  currentUser: User;
  onBackToStore: () => void;
  onLogout: () => void;
  homeConfig: HomePageConfig;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  currentUser,
  onBackToStore,
  onLogout,
  homeConfig: initialHomeConfig,
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'new-product' | 'orders' | 'config' | 'users'>('dashboard');
  const [products, setProducts] = useState<ProductItem[]>(() => productsService.getAll());
  const [orders, setOrders] = useState<Order[]>(() => ordersService.getAll());
  const [users, setUsers] = useState<User[]>(() => authService.getAllUsers());
  const [homeConfig, setHomeConfig] = useState<HomePageConfig>(initialHomeConfig);

  // Filters for products
  const [productSearch, setProductSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ProductCategory | 'todos'>('todos');
  const [stockFilter, setStockFilter] = useState<'all' | 'in_stock' | 'out_of_stock'>('all');

  // Edit product state
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);

  // Orders filters
  const [orderSearch, setOrderSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedOrderDetails, setSelectedOrderDetails] = useState<Order | null>(null);
  const [trackingInput, setTrackingInput] = useState<{ [orderId: string]: string }>({});

  // Product Form State (for new or editing product)
  const [formData, setFormData] = useState<Partial<ProductItem>>({
    name: '',
    brand: 'Dynamic Ink',
    category: 'tintas',
    price: 150,
    originalPrice: 180,
    image: '/products/dynamic-triple-black.png',
    description: '',
    inStock: true,
    stockQuantity: 10,
    isFeatured: false,
    isBestSeller: false,
    badge: '',
    specs: {
      volume: '120ml',
      anvisa: '80485730012',
      material: 'Pigmento orgânico puro',
      usage: 'Profissional',
    }
  });

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Subscriptions
  useEffect(() => {
    const unsubProd = productsService.subscribe((list) => setProducts(list));
    const unsubOrd = ordersService.subscribe((list) => setOrders(list));
    return () => {
      unsubProd();
      unsubOrd();
    };
  }, []);

  // Sync editing product to form
  useEffect(() => {
    if (editingProduct) {
      setFormData({
        ...editingProduct,
        specs: { ...editingProduct.specs }
      });
      setActiveTab('new-product');
    }
  }, [editingProduct]);

  // Form submit (Add or Edit)
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) {
      showToast('Preencha os campos obrigatórios do produto.');
      return;
    }

    if (editingProduct) {
      // Update
      const updated: ProductItem = {
        ...(editingProduct),
        ...(formData as ProductItem),
        id: editingProduct.id
      };
      productsService.update(updated);
      showToast(`Produto "${updated.name}" atualizado com sucesso!`);
      setEditingProduct(null);
    } else {
      // Create
      const newProd: ProductItem = {
        id: 'prod-' + Date.now(),
        name: formData.name || 'Novo Produto',
        brand: formData.brand || 'Royal Supply',
        category: formData.category || 'tintas',
        price: Number(formData.price) || 0,
        originalPrice: formData.originalPrice ? Number(formData.originalPrice) : undefined,
        image: formData.image || '/products/dynamic-triple-black.png',
        description: formData.description || 'Produto de alta precisão para tatuadores e piercers profissionais.',
        inStock: formData.inStock ?? true,
        stockQuantity: Number(formData.stockQuantity) || 10,
        isFeatured: formData.isFeatured,
        isBestSeller: formData.isBestSeller,
        badge: formData.badge,
        specs: formData.specs || { anvisa: 'Regulamentado Anvisa' }
      };
      productsService.add(newProd);
      showToast(`Produto "${newProd.name}" cadastrado no catálogo!`);
    }

    // Reset
    setFormData({
      name: '',
      brand: 'Dynamic Ink',
      category: 'tintas',
      price: 150,
      originalPrice: 180,
      image: '/products/dynamic-triple-black.png',
      description: '',
      inStock: true,
      stockQuantity: 10,
      isFeatured: false,
      isBestSeller: false,
      specs: { anvisa: 'Regulamentado Anvisa' }
    });
    setActiveTab('products');
  };

  const handleDeleteProduct = (id: string, name: string) => {
    if (window.confirm(`Tem certeza que deseja remover o produto "${name}" do catálogo?`)) {
      productsService.delete(id);
      showToast(`Produto "${name}" removido.`);
    }
  };

  const handleToggleStock = (product: ProductItem) => {
    const updated = { ...product, inStock: !product.inStock };
    productsService.update(updated);
    showToast(`Status de estoque de "${product.name}" alterado.`);
  };

  const handleSaveHomeConfig = (e: React.FormEvent) => {
    e.preventDefault();
    productsService.updateHomePageConfig(homeConfig);
    showToast('Configurações da loja salvas com sucesso!');
  };

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    ordersService.updateStatus(orderId, newStatus);
    showToast(`Status do pedido atualizado para "${newStatus}".`);
  };

  const handleSaveTracking = (orderId: string) => {
    const code = trackingInput[orderId];
    if (!code || !code.trim()) {
      showToast('Digite um código de rastreio válido.');
      return;
    }
    ordersService.updateTrackingCode(orderId, code.trim());
    showToast(`Código de rastreamento ${code} salvo com sucesso!`);
    setTrackingInput((prev) => ({ ...prev, [orderId]: '' }));
  };

  const handleToggleUserRole = (userId: string) => {
    const updated = authService.toggleUserRole(userId);
    if (updated) {
      setUsers(authService.getAllUsers());
      showToast(`Permissão de "${updated.name}" alterada para ${updated.role}.`);
    }
  };

  // Metrics
  const totalRevenue = useMemo(() => {
    return orders.reduce((acc, o) => acc + (o.status !== 'cancelled' ? o.total : 0), 0);
  }, [orders]);

  const lowStockCount = useMemo(() => {
    return products.filter((p) => p.stockQuantity <= 3 || !p.inStock).length;
  }, [products]);

  const pendingOrdersCount = useMemo(() => {
    return orders.filter((o) => o.status === 'pending' || o.status === 'preparing').length;
  }, [orders]);

  // Filtered products list
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchSearch = productSearch.trim() === '' || 
        p.name.toLowerCase().includes(productSearch.toLowerCase()) || 
        p.brand.toLowerCase().includes(productSearch.toLowerCase());
      const matchCategory = categoryFilter === 'todos' || p.category === categoryFilter;
      const matchStock = stockFilter === 'all' || 
        (stockFilter === 'in_stock' && p.inStock) || 
        (stockFilter === 'out_of_stock' && !p.inStock);
      return matchSearch && matchCategory && matchStock;
    });
  }, [products, productSearch, categoryFilter, stockFilter]);

  // Filtered orders list
  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchSearch = orderSearch.trim() === '' ||
        o.orderNumber.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.customer.fullName.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.customer.phone.includes(orderSearch);
      const matchStatus = statusFilter === 'all' || o.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [orders, orderSearch, statusFilter]);

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  return (
    <div className="min-h-screen bg-[#08090c] text-zinc-100 flex flex-col font-sans selection:bg-[#c59b27]/30">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 px-5 py-3 bg-[#11131a] border border-[#c59b27] text-white text-xs shadow-2xl flex items-center gap-3 animate-in slide-in-from-top duration-300">
          <CheckCircle2 className="w-4 h-4 text-[#c59b27] flex-shrink-0" />
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="ml-auto text-zinc-400 hover:text-white">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Top Admin Header Bar */}
      <header className="bg-[#0b0c12] border-b border-white/10 sticky top-0 z-30">
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#c59b27] to-transparent" />
        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToStore}
              className="h-8 px-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar à Loja</span>
            </button>

            <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />

            <div className="flex items-center gap-2.5">
              <RoyalLogo size="sm" />
              <div className="flex flex-col">
                <span className="font-['Cinzel'] text-sm sm:text-base font-normal tracking-[0.15em] text-white">
                  PAINEL ADMINISTRATIVO
                </span>
                <span className="text-[9px] uppercase tracking-widest text-[#c59b27] font-mono -mt-0.5">
                  Royal Supply & Studio Management
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-[#1c1810] border border-[#c59b27]/40 text-[#c59b27] text-xs font-mono">
              <Shield className="w-3.5 h-3.5" />
              <span>{currentUser.name} (Admin)</span>
            </div>

            <button
              onClick={onLogout}
              className="h-8 px-3 rounded-full border border-white/10 hover:border-red-400/40 bg-white/5 text-zinc-300 hover:text-red-400 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Sair do Sistema"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Encerrar Sessão</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Container with Sidebar + Content */}
      <div className="flex-1 flex max-w-[1600px] w-full mx-auto">
        {/* Sidebar Nav */}
        <aside className="w-64 border-r border-white/10 bg-[#090a0f] p-4 hidden md:flex flex-col justify-between shrink-0">
          <div className="space-y-1">
            <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 px-3 py-2">
              Navegação
            </p>

            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs rounded transition-colors text-left cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-white/10 text-white font-semibold border-l-2 border-[#c59b27]'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
              }`}
            >
              <Sliders className="w-4 h-4 text-[#c59b27]" />
              <span>Visão Geral</span>
            </button>

            <button
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center justify-between px-3 py-2.5 text-xs rounded transition-colors text-left cursor-pointer ${
                activeTab === 'products'
                  ? 'bg-white/10 text-white font-semibold border-l-2 border-[#c59b27]'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <Package className="w-4 h-4 text-[#c59b27]" />
                <span>Catálogo & Estoque</span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">
                {products.length}
              </span>
            </button>

            <button
              onClick={() => {
                setEditingProduct(null);
                setActiveTab('new-product');
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs rounded transition-colors text-left cursor-pointer ${
                activeTab === 'new-product' && !editingProduct
                  ? 'bg-white/10 text-white font-semibold border-l-2 border-[#c59b27]'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
              }`}
            >
              <PlusCircle className="w-4 h-4 text-[#c59b27]" />
              <span>Cadastrar Produto</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center justify-between px-3 py-2.5 text-xs rounded transition-colors text-left cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-white/10 text-white font-semibold border-l-2 border-[#c59b27]'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <Truck className="w-4 h-4 text-[#c59b27]" />
                <span>Pedidos & Envio</span>
              </div>
              {pendingOrdersCount > 0 && (
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                  {pendingOrdersCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('config')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs rounded transition-colors text-left cursor-pointer ${
                activeTab === 'config'
                  ? 'bg-white/10 text-white font-semibold border-l-2 border-[#c59b27]'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
              }`}
            >
              <Settings className="w-4 h-4 text-[#c59b27]" />
              <span>Configurações da Loja</span>
            </button>

            <button
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center justify-between px-3 py-2.5 text-xs rounded transition-colors text-left cursor-pointer ${
                activeTab === 'users'
                  ? 'bg-white/10 text-white font-semibold border-l-2 border-[#c59b27]'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4 text-[#c59b27]" />
                <span>Gestão de Acessos</span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">
                {users.length}
              </span>
            </button>
          </div>

          <div className="pt-4 border-t border-white/10 text-[11px] text-zinc-500 font-light space-y-1">
            <div>Royal Supply v2.0</div>
            <div>Liberty Mall • Brasília - DF</div>
          </div>
        </aside>

        {/* Mobile Horizontal Navigation Tabs */}
        <div className="md:hidden flex overflow-x-auto w-full border-b border-white/10 bg-[#090a0f] p-2 gap-1 scrollbar-none text-xs">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-3 py-1.5 whitespace-nowrap rounded ${activeTab === 'dashboard' ? 'bg-[#c59b27] text-black font-semibold' : 'text-zinc-400'}`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-3 py-1.5 whitespace-nowrap rounded ${activeTab === 'products' ? 'bg-[#c59b27] text-black font-semibold' : 'text-zinc-400'}`}
          >
            Produtos ({products.length})
          </button>
          <button
            onClick={() => { setEditingProduct(null); setActiveTab('new-product'); }}
            className={`px-3 py-1.5 whitespace-nowrap rounded ${activeTab === 'new-product' ? 'bg-[#c59b27] text-black font-semibold' : 'text-zinc-400'}`}
          >
            + Novo
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-3 py-1.5 whitespace-nowrap rounded ${activeTab === 'orders' ? 'bg-[#c59b27] text-black font-semibold' : 'text-zinc-400'}`}
          >
            Pedidos ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('config')}
            className={`px-3 py-1.5 whitespace-nowrap rounded ${activeTab === 'config' ? 'bg-[#c59b27] text-black font-semibold' : 'text-zinc-400'}`}
          >
            Loja
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-3 py-1.5 whitespace-nowrap rounded ${activeTab === 'users' ? 'bg-[#c59b27] text-black font-semibold' : 'text-zinc-400'}`}
          >
            Usuários
          </button>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div>
                <h2 className="font-['Cinzel'] text-2xl sm:text-3xl text-white font-normal">
                  Visão Geral do Negócio
                </h2>
                <p className="text-xs text-zinc-400 font-light mt-1">
                  Métricas em tempo real da distribuidora e estúdio Royal Arte e Joias.
                </p>
              </div>

              {/* Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-none bg-[#0e1017] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-zinc-400 text-xs font-mono uppercase tracking-wider">
                    <span>Faturamento Total</span>
                    <DollarSign className="w-4 h-4 text-[#c59b27]" />
                  </div>
                  <div className="text-2xl font-bold font-mono text-white">
                    {formatPrice(totalRevenue)}
                  </div>
                  <div className="text-[11px] text-zinc-500">
                    Soma de pedidos faturados
                  </div>
                </div>

                <div className="p-5 rounded-none bg-[#0e1017] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-zinc-400 text-xs font-mono uppercase tracking-wider">
                    <span>Pedidos Registrados</span>
                    <ShoppingBag className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-2xl font-bold font-mono text-white">
                    {orders.length}
                  </div>
                  <div className="text-[11px] text-emerald-400/80">
                    {pendingOrdersCount} aguardando envio/retirada
                  </div>
                </div>

                <div className="p-5 rounded-none bg-[#0e1017] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-zinc-400 text-xs font-mono uppercase tracking-wider">
                    <span>Produtos Ativos</span>
                    <Package className="w-4 h-4 text-[#c59b27]" />
                  </div>
                  <div className="text-2xl font-bold font-mono text-white">
                    {products.length}
                  </div>
                  <div className="text-[11px] text-zinc-500">
                    6 categorias no catálogo
                  </div>
                </div>

                <div className="p-5 rounded-none bg-[#0e1017] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-zinc-400 text-xs font-mono uppercase tracking-wider">
                    <span>Alerta de Reposição</span>
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="text-2xl font-bold font-mono text-amber-400">
                    {lowStockCount}
                  </div>
                  <div className="text-[11px] text-zinc-500">
                    Itens com estoque baixo (&lt;= 3)
                  </div>
                </div>
              </div>

              {/* Recent Orders in Dashboard */}
              <div className="p-6 bg-[#0e1017] border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-['Cinzel'] text-lg text-white">
                    Últimos Pedidos Recebidos
                  </h3>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="text-xs text-[#c59b27] hover:underline cursor-pointer"
                  >
                    Ver todos os pedidos →
                  </button>
                </div>

                <div className="divide-y divide-white/5 overflow-x-auto">
                  {orders.slice(0, 5).map((order) => (
                    <div key={order.id} className="py-3 flex items-center justify-between gap-4 text-xs">
                      <div>
                        <div className="font-mono font-bold text-white">{order.orderNumber}</div>
                        <div className="text-zinc-400 font-light">{order.customer.fullName} • {order.customer.city}/{order.customer.state}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono font-bold text-[#c59b27]">{formatPrice(order.total)}</div>
                        <span className={`inline-block px-2 py-0.5 text-[10px] uppercase font-mono rounded ${
                          order.status === 'delivered' ? 'bg-emerald-950 text-emerald-300' :
                          order.status === 'shipped' ? 'bg-blue-950 text-blue-300' :
                          order.status === 'preparing' ? 'bg-amber-950 text-amber-300' : 'bg-zinc-800 text-zinc-300'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS CATALOG */}
          {activeTab === 'products' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-['Cinzel'] text-2xl text-white font-normal">
                    Catálogo de Produtos & Estoque
                  </h2>
                  <p className="text-xs text-zinc-400 font-light mt-0.5">
                    Gerencie especificações técnicas, preços e disponibilidade imediata.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setEditingProduct(null);
                    setActiveTab('new-product');
                  }}
                  className="px-4 py-2 bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-zinc-200 transition-colors flex items-center gap-2 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Cadastrar Novo Produto</span>
                </button>
              </div>

              {/* Filter Strip */}
              <div className="p-4 bg-[#0e1017] border border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex-1 min-w-[220px] max-w-sm relative">
                  <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Buscar por nome ou marca..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    className="w-full bg-[#13141d] border border-white/10 pl-9 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#c59b27]"
                  />
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value as any)}
                    className="bg-[#13141d] border border-white/10 px-3 py-1.5 text-xs text-zinc-200 focus:outline-none"
                  >
                    <option value="todos">Todas as Categorias</option>
                    <option value="tintas">Tintas & Pigmentos</option>
                    <option value="cartuchos">Cartuchos Cirúrgicos</option>
                    <option value="biosseguranca">Biossegurança & EPIs</option>
                    <option value="cuidados">Cuidados & Transfers</option>
                    <option value="acessorios">Acessórios & Treino</option>
                    <option value="coworking">Bancadas & Espaço</option>
                  </select>

                  <select
                    value={stockFilter}
                    onChange={(e) => setStockFilter(e.target.value as any)}
                    className="bg-[#13141d] border border-white/10 px-3 py-1.5 text-xs text-zinc-200 focus:outline-none"
                  >
                    <option value="all">Todo Estoque</option>
                    <option value="in_stock">Em Estoque</option>
                    <option value="out_of_stock">Esgotados</option>
                  </select>
                </div>
              </div>

              {/* Products Table */}
              <div className="border border-white/10 bg-[#0e1017] overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#141620] text-zinc-400 uppercase font-mono tracking-wider text-[10px] border-b border-white/10">
                    <tr>
                      <th className="py-3 px-4">Item</th>
                      <th className="py-3 px-4">Categoria</th>
                      <th className="py-3 px-4">Preço</th>
                      <th className="py-3 px-4">Estoque</th>
                      <th className="py-3 px-4">Disponibilidade</th>
                      <th className="py-3 px-4 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-3 px-4 flex items-center gap-3">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-10 h-10 object-contain bg-[#181a24] p-1 border border-white/5 shrink-0"
                          />
                          <div>
                            <div className="font-semibold text-white">{p.name}</div>
                            <div className="text-[11px] text-zinc-500 font-mono">{p.brand}</div>
                          </div>
                        </td>
                        <td className="py-3 px-4 uppercase font-mono text-[10.5px] text-zinc-400">
                          {p.category}
                        </td>
                        <td className="py-3 px-4 font-mono font-semibold text-white">
                          {formatPrice(p.price)}
                        </td>
                        <td className="py-3 px-4 font-mono">
                          <span className={p.stockQuantity <= 3 ? 'text-amber-400 font-bold' : 'text-zinc-300'}>
                            {p.stockQuantity} un
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <button
                            onClick={() => handleToggleStock(p)}
                            className={`px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded cursor-pointer transition-colors ${
                              p.inStock
                                ? 'bg-emerald-950/80 border border-emerald-500/40 text-emerald-300'
                                : 'bg-red-950/80 border border-red-500/40 text-red-300'
                            }`}
                          >
                            {p.inStock ? 'Ativo' : 'Esgotado'}
                          </button>
                        </td>
                        <td className="py-3 px-4 text-right space-x-2">
                          <button
                            onClick={() => setEditingProduct(p)}
                            className="p-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                            title="Editar Produto"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id, p.name)}
                            className="p-1.5 text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                            title="Excluir Produto"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: NEW / EDIT PRODUCT */}
          {activeTab === 'new-product' && (
            <div className="max-w-3xl space-y-6 animate-in fade-in duration-200">
              <div>
                <h2 className="font-['Cinzel'] text-2xl text-white font-normal">
                  {editingProduct ? `Editar: ${editingProduct.name}` : 'Cadastrar Novo Produto'}
                </h2>
                <p className="text-xs text-zinc-400 font-light mt-0.5">
                  Preencha as informações técnicas e imagens do produto para exibição na loja.
                </p>
              </div>

              <form onSubmit={handleSaveProduct} className="p-6 bg-[#0e1017] border border-white/10 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      Nome do Produto *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ex: Tinta Dynamic Triple Black 240ml"
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#c59b27]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      Marca / Fabricante
                    </label>
                    <input
                      type="text"
                      value={formData.brand || ''}
                      onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                      placeholder="Ex: Dynamic Ink USA"
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#c59b27]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      Categoria
                    </label>
                    <select
                      value={formData.category || 'tintas'}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c59b27]"
                    >
                      <option value="tintas">Tintas & Pigmentos</option>
                      <option value="cartuchos">Cartuchos Cirúrgicos</option>
                      <option value="biosseguranca">Biossegurança & EPIs</option>
                      <option value="cuidados">Cuidados & Transfers</option>
                      <option value="acessorios">Acessórios & Treino</option>
                      <option value="coworking">Bancadas & Espaço</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      Preço de Venda (R$) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={formData.price || ''}
                      onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                      placeholder="Ex: 450.00"
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#c59b27]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      Preço Original / De (R$)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.originalPrice || ''}
                      onChange={(e) => setFormData({ ...formData, originalPrice: parseFloat(e.target.value) || undefined })}
                      placeholder="Ex: 490.00"
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#c59b27]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      Quantidade em Estoque
                    </label>
                    <input
                      type="number"
                      value={formData.stockQuantity ?? 10}
                      onChange={(e) => setFormData({ ...formData, stockQuantity: parseInt(e.target.value) || 0 })}
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c59b27]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      URL da Imagem
                    </label>
                    <input
                      type="text"
                      value={formData.image || ''}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      placeholder="/products/nome-da-imagem.png"
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#c59b27]"
                    />
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      Descrição Detalhada
                    </label>
                    <textarea
                      rows={3}
                      value={formData.description || ''}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Descreva as características técnicas, pureza, indicações de uso..."
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#c59b27]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      Registro ANVISA / Laudo
                    </label>
                    <input
                      type="text"
                      value={formData.specs?.anvisa || ''}
                      onChange={(e) => setFormData({ ...formData, specs: { ...formData.specs, anvisa: e.target.value } })}
                      placeholder="Ex: 80485730012"
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c59b27]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      Volume / Apresentação
                    </label>
                    <input
                      type="text"
                      value={formData.specs?.volume || ''}
                      onChange={(e) => setFormData({ ...formData, specs: { ...formData.specs, volume: e.target.value } })}
                      placeholder="Ex: 240ml (8oz)"
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c59b27]"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-zinc-300">
                    <input
                      type="checkbox"
                      checked={formData.inStock ?? true}
                      onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
                      className="rounded accent-[#c59b27]"
                    />
                    <span>Produto Ativo para Venda</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer text-xs text-zinc-300">
                    <input
                      type="checkbox"
                      checked={formData.isFeatured ?? false}
                      onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                      className="rounded accent-[#c59b27]"
                    />
                    <span>Destaque na Página Inicial</span>
                  </label>
                </div>

                <div className="flex gap-3 pt-4 border-t border-white/10">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-zinc-200 transition-colors cursor-pointer"
                  >
                    {editingProduct ? 'Salvar Alterações' : 'Cadastrar no Catálogo'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProduct(null);
                      setActiveTab('products');
                    }}
                    className="px-6 py-2.5 bg-white/5 border border-white/10 text-zinc-300 text-xs uppercase tracking-widest hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 4: ORDERS & LOGISTICS */}
          {activeTab === 'orders' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-['Cinzel'] text-2xl text-white font-normal">
                    Gestão de Pedidos & Logística
                  </h2>
                  <p className="text-xs text-zinc-400 font-light mt-0.5">
                    Controle de pagamentos, despachos Sedex e retiradas no Shopping Liberty Mall.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-zinc-400">Total: {orders.length} pedidos</span>
                </div>
              </div>

              {/* Filters */}
              <div className="p-4 bg-[#0e1017] border border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex-1 min-w-[220px] max-w-sm relative">
                  <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Buscar código, cliente ou telefone..."
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    className="w-full bg-[#13141d] border border-white/10 pl-9 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-[#13141d] border border-white/10 px-3 py-1.5 text-xs text-zinc-200 focus:outline-none"
                >
                  <option value="all">Todos os Status</option>
                  <option value="pending">Pendente</option>
                  <option value="paid">Pago</option>
                  <option value="preparing">Em Preparo</option>
                  <option value="shipped">Enviado</option>
                  <option value="delivered">Entregue</option>
                </select>
              </div>

              {/* Orders List */}
              <div className="space-y-4">
                {filteredOrders.map((order) => (
                  <div key={order.id} className="p-5 bg-[#0e1017] border border-white/10 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/5">
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-bold text-sm text-white">
                          {order.orderNumber}
                        </span>
                        <span className="text-zinc-600">•</span>
                        <span className="text-xs text-zinc-400">
                          {new Date(order.createdAt).toLocaleDateString('pt-BR')} às {new Date(order.createdAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-[#c59b27]">
                          {formatPrice(order.total)}
                        </span>

                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                          className="bg-[#141622] border border-white/15 rounded px-2.5 py-1 text-xs text-zinc-200 font-mono cursor-pointer focus:outline-none"
                        >
                          <option value="pending">Pendente</option>
                          <option value="paid">Pago</option>
                          <option value="preparing">Em Preparo</option>
                          <option value="shipped">Enviado</option>
                          <option value="delivered">Entregue</option>
                          <option value="cancelled">Cancelado</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      <div>
                        <span className="text-zinc-500 font-mono text-[10.5px] uppercase block mb-1">
                          Cliente & Contato
                        </span>
                        <div className="font-semibold text-white">{order.customer.fullName}</div>
                        <div className="text-zinc-400">{order.customer.phone}</div>
                        <div className="text-zinc-400">{order.customer.email}</div>
                      </div>

                      <div>
                        <span className="text-zinc-500 font-mono text-[10.5px] uppercase block mb-1">
                          Entrega / Destino
                        </span>
                        <div className="text-zinc-300">
                          {order.deliveryMethod === 'pickup_liberty' ? 'Retirada no Shopping Liberty Mall' : 
                           order.deliveryMethod === 'express_df' ? 'Motoboy Express DF' : 'Correios Sedex'}
                        </div>
                        <div className="text-zinc-400 font-light">
                          {order.customer.street}, {order.customer.number} - {order.customer.city}/{order.customer.state}
                        </div>
                      </div>

                      <div>
                        <span className="text-zinc-500 font-mono text-[10.5px] uppercase block mb-1">
                          Rastreamento & Notas
                        </span>
                        {order.trackingCode ? (
                          <div className="font-mono text-emerald-400 font-semibold flex items-center gap-1">
                            <Truck className="w-3.5 h-3.5" />
                            <span>{order.trackingCode}</span>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="Código Sedex"
                              value={trackingInput[order.id] || ''}
                              onChange={(e) => setTrackingInput({ ...trackingInput, [order.id]: e.target.value })}
                              className="w-full bg-[#13141d] border border-white/10 px-2 py-1 text-xs text-white"
                            />
                            <button
                              onClick={() => handleSaveTracking(order.id)}
                              className="px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold"
                            >
                              Salvar
                            </button>
                          </div>
                        )}
                        {order.customer.notes && (
                          <p className="text-zinc-500 italic mt-1 text-[11px]">"{order.customer.notes}"</p>
                        )}
                      </div>
                    </div>

                    {/* Order Items Preview */}
                    <div className="pt-3 border-t border-white/5 flex flex-wrap items-center gap-3">
                      <span className="text-[11px] font-mono text-zinc-500">Itens:</span>
                      {order.items.map((it, idx) => (
                        <span key={idx} className="text-xs text-zinc-300 bg-white/5 px-2 py-0.5 rounded">
                          {it.quantity}x {it.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: HOME CONFIG */}
          {activeTab === 'config' && (
            <div className="max-w-2xl space-y-6 animate-in fade-in duration-200">
              <div>
                <h2 className="font-['Cinzel'] text-2xl text-white font-normal">
                  Configurações da Loja
                </h2>
                <p className="text-xs text-zinc-400 font-light mt-0.5">
                  Atualize textos principais, WhatsApp de atendimento e canais oficiais.
                </p>
              </div>

              <form onSubmit={handleSaveHomeConfig} className="p-6 bg-[#0e1017] border border-white/10 space-y-4">
                <div className="space-y-1">
                  <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                    Aviso do Topo (Barra Superior)
                  </label>
                  <input
                    type="text"
                    value={homeConfig.announcementText}
                    onChange={(e) => setHomeConfig({ ...homeConfig, announcementText: e.target.value })}
                    className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                    Título Principal do Hero Banner
                  </label>
                  <input
                    type="text"
                    value={homeConfig.heroTitle}
                    onChange={(e) => setHomeConfig({ ...homeConfig, heroTitle: e.target.value })}
                    className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                    Subtítulo do Hero Banner
                  </label>
                  <textarea
                    rows={2}
                    value={homeConfig.heroSubtitle}
                    onChange={(e) => setHomeConfig({ ...homeConfig, heroSubtitle: e.target.value })}
                    className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      WhatsApp (Número com DDD)
                    </label>
                    <input
                      type="text"
                      value={homeConfig.whatsappNumber}
                      onChange={(e) => setHomeConfig({ ...homeConfig, whatsappNumber: e.target.value })}
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      WhatsApp (Exibição Formatada)
                    </label>
                    <input
                      type="text"
                      value={homeConfig.whatsappDisplay}
                      onChange={(e) => setHomeConfig({ ...homeConfig, whatsappDisplay: e.target.value })}
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                    Endereço Oficial da Sede
                  </label>
                  <input
                    type="text"
                    value={homeConfig.storeAddress}
                    onChange={(e) => setHomeConfig({ ...homeConfig, storeAddress: e.target.value })}
                    className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                    Horários de Funcionamento
                  </label>
                  <input
                    type="text"
                    value={homeConfig.businessHours}
                    onChange={(e) => setHomeConfig({ ...homeConfig, businessHours: e.target.value })}
                    className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 mt-2 bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-zinc-200 transition-colors cursor-pointer"
                >
                  Salvar Configurações
                </button>
              </form>
            </div>
          )}

          {/* TAB 6: USERS */}
          {activeTab === 'users' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <h2 className="font-['Cinzel'] text-2xl text-white font-normal">
                  Usuários & Controle de Acessos
                </h2>
                <p className="text-xs text-zinc-400 font-light mt-0.5">
                  Gerencie contas cadastradas e defina permissões de administrador.
                </p>
              </div>

              <div className="border border-white/10 bg-[#0e1017] overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#141620] text-zinc-400 uppercase font-mono tracking-wider text-[10px] border-b border-white/10">
                    <tr>
                      <th className="py-3 px-4">Nome</th>
                      <th className="py-3 px-4">E-mail</th>
                      <th className="py-3 px-4">Telefone</th>
                      <th className="py-3 px-4">Papel / Função</th>
                      <th className="py-3 px-4 text-right">Alterar Acesso</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {users.map((u) => (
                      <tr key={u.id} className="hover:bg-white/[0.02]">
                        <td className="py-3 px-4 font-semibold text-white">
                          {u.name}
                        </td>
                        <td className="py-3 px-4 font-mono text-zinc-300">
                          {u.email}
                        </td>
                        <td className="py-3 px-4 text-zinc-400 font-mono">
                          {u.phone || '—'}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-0.5 text-[10px] uppercase font-mono rounded ${
                            u.role === 'admin'
                              ? 'bg-amber-950/80 border border-amber-500/40 text-amber-300 font-bold'
                              : 'bg-zinc-800 text-zinc-300'
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => handleToggleUserRole(u.id)}
                            className="text-xs text-[#c59b27] hover:underline cursor-pointer"
                          >
                            Alternar para {u.role === 'admin' ? 'Cliente' : 'Admin'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
