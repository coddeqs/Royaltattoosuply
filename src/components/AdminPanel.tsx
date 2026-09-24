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
  ExternalLink,
  Tag,
  Layers,
  Image as ImageIcon,
  Power,
  CreditCard,
  QrCode,
  Printer,
  MessageCircle,
  FolderOpen,
  Award,
  Clock,
  Sparkles
} from 'lucide-react';
import { 
  ProductItem, 
  ProductCategory, 
  HomePageConfig, 
  User, 
  Order, 
  OrderStatus,
  BrandItem,
  CategoryItem,
  Coupon,
  MediaAsset
} from '../types';
import { productsService } from '../services/productsService';
import { ordersService } from '../services/ordersService';
import { authService } from '../services/authService';
import { brandsService } from '../services/brandsService';
import { categoriesService } from '../services/categoriesService';
import { couponsService } from '../services/couponsService';
import { mediaService } from '../services/mediaService';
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
  // Navigation Tabs (11 Complete Modules matching IVRelojoaria)
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'products' | 'new-product' | 'categories' | 'brands' | 'home-manager' | 'orders' | 'coupons' | 'media' | 'integrations' | 'users'
  >('dashboard');

  // Live Data States
  const [products, setProducts] = useState<ProductItem[]>(() => productsService.getAll());
  const [orders, setOrders] = useState<Order[]>(() => ordersService.getAll());
  const [brands, setBrands] = useState<BrandItem[]>(() => brandsService.getAll());
  const [categories, setCategories] = useState<CategoryItem[]>(() => categoriesService.getAll());
  const [coupons, setCoupons] = useState<Coupon[]>(() => couponsService.getAll());
  const [mediaList, setMediaList] = useState<MediaAsset[]>(() => mediaService.getAll());
  const [users, setUsers] = useState<User[]>(() => authService.getAllUsers());
  const [homeConfig, setHomeConfig] = useState<HomePageConfig>(initialHomeConfig);

  // Filters
  const [productSearch, setProductSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ProductCategory | 'todos'>('todos');
  const [stockFilter, setStockFilter] = useState<'all' | 'in_stock' | 'out_of_stock'>('all');
  const [orderSearch, setOrderSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [mediaCategory, setMediaCategory] = useState<MediaAsset['category'] | 'all'>('all');

  // Modal / Selection States
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [selectedNfeOrder, setSelectedNfeOrder] = useState<Order | null>(null);
  const [selectedOrderDetails, setSelectedOrderDetails] = useState<Order | null>(null);
  const [trackingInput, setTrackingInput] = useState<{ [orderId: string]: string }>({});

  // Product Form State
  const [productForm, setProductForm] = useState<Partial<ProductItem>>({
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
      material: 'Pigmento puro esterilizado',
      usage: 'Tatuagem Profissional',
    }
  });

  // Brand Form State
  const [newBrandForm, setNewBrandForm] = useState<Partial<BrandItem>>({
    name: '',
    country: 'Brasil',
    description: '',
    featured: true,
    website: ''
  });

  // Coupon Form State
  const [newCouponForm, setNewCouponForm] = useState<Partial<Coupon>>({
    code: '',
    discountType: 'percentage',
    discountValue: 10,
    minOrderValue: 100,
    active: true,
    validUntil: '2026-12-31'
  });

  // Media Upload Input
  const [newMediaUrl, setNewMediaUrl] = useState('');
  const [newMediaName, setNewMediaName] = useState('');
  const [newMediaCat, setNewMediaCat] = useState<MediaAsset['category']>('products');

  // Master Switch for Online Checkout
  const [isOnlineCheckoutEnabled, setIsOnlineCheckoutEnabled] = useState<boolean>(() => {
    return homeConfig.isOnlineCheckoutEnabled ?? true;
  });

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Subscriptions to all services
  useEffect(() => {
    const unsubProd = productsService.subscribe((list) => setProducts(list));
    const unsubOrd = ordersService.subscribe((list) => setOrders(list));
    const unsubBrands = brandsService.subscribe((list) => setBrands(list));
    const unsubCats = categoriesService.subscribe((list) => setCategories(list));
    const unsubCoups = couponsService.subscribe((list) => setCoupons(list));
    const unsubMedia = mediaService.subscribe((list) => setMediaList(list));
    return () => {
      unsubProd();
      unsubOrd();
      unsubBrands();
      unsubCats();
      unsubCoups();
      unsubMedia();
    };
  }, []);

  // Sync editing product to form
  useEffect(() => {
    if (editingProduct) {
      setProductForm({
        ...editingProduct,
        specs: { ...editingProduct.specs }
      });
      setActiveTab('new-product');
    }
  }, [editingProduct]);

  // Form: Save Product
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price) {
      showToast('Preencha os campos obrigatórios do produto.');
      return;
    }

    if (editingProduct) {
      const updated: ProductItem = {
        ...(editingProduct),
        ...(productForm as ProductItem),
        id: editingProduct.id
      };
      productsService.update(updated);
      showToast(`Produto "${updated.name}" atualizado com sucesso!`);
      setEditingProduct(null);
    } else {
      const newProd: ProductItem = {
        id: 'prod-' + Date.now(),
        name: productForm.name || 'Novo Produto',
        brand: productForm.brand || 'Royal Supply',
        category: productForm.category || 'tintas',
        price: Number(productForm.price) || 0,
        originalPrice: productForm.originalPrice ? Number(productForm.originalPrice) : undefined,
        image: productForm.image || '/products/dynamic-triple-black.png',
        description: productForm.description || 'Produto de alta precisão para tatuadores e piercers profissionais.',
        inStock: productForm.inStock ?? true,
        stockQuantity: Number(productForm.stockQuantity) || 10,
        isFeatured: productForm.isFeatured,
        isBestSeller: productForm.isBestSeller,
        badge: productForm.badge,
        specs: productForm.specs || { anvisa: 'Regulamentado Anvisa' }
      };
      productsService.add(newProd);
      showToast(`Produto "${newProd.name}" cadastrado no catálogo!`);
    }

    // Reset Form
    setProductForm({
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
    showToast(`Status de "${product.name}" alterado.`);
  };

  const handleQuickStockChange = (product: ProductItem, delta: number) => {
    const newQty = Math.max(0, product.stockQuantity + delta);
    const updated = { ...product, stockQuantity: newQty, inStock: newQty > 0 };
    productsService.update(updated);
    showToast(`Estoque de "${product.name}": ${newQty} un`);
  };

  // Orders Actions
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
    showToast(`Código ${code} salvo com sucesso!`);
    setTrackingInput((prev) => ({ ...prev, [orderId]: '' }));
  };

  const handleSendWhatsAppNotification = (order: Order) => {
    const cleanPhone = order.customer.phone.replace(/\D/g, '');
    let msg = `Olá, *${order.customer.fullName}*! ⚜️\n`;
    msg += `Aqui é da equipe de atendimento da *Royal Tattoo Supply & Studio* (Shopping Liberty Mall).\n\n`;
    msg += `Atualização do seu Pedido *#${order.orderNumber}*:\n`;
    msg += `Status Atual: *${order.status.toUpperCase()}*\n`;
    if (order.trackingCode) {
      msg += `Código de Rastreamento Sedex: *${order.trackingCode}*\n`;
    }
    msg += `\nQualquer dúvida estamos à disposição!`;
    const url = `https://wa.me/55${cleanPhone}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  // Master Checkout Switch
  const handleToggleCheckoutMaster = () => {
    const next = !isOnlineCheckoutEnabled;
    setIsOnlineCheckoutEnabled(next);
    productsService.setOnlineCheckoutEnabled(next);
    showToast(next ? 'Checkout Online ATIVADO para clientes.' : 'Checkout Online PAUSADO (Somente WhatsApp).');
  };

  // Home Config Save
  const handleSaveHomeConfig = (e: React.FormEvent) => {
    e.preventDefault();
    productsService.updateHomePageConfig({
      ...homeConfig,
      isOnlineCheckoutEnabled
    });
    showToast('Configurações da vitrine e da loja salvas!');
  };

  const handleResetHomeConfig = () => {
    if (window.confirm('Deseja restaurar todas as configurações e textos institucionais para o padrão de fábrica?')) {
      productsService.resetToDefault();
      setHomeConfig(productsService.getHomePageConfig());
      showToast('Configurações restauradas para o padrão!');
    }
  };

  // Brand Management
  const handleAddBrand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBrandForm.name) return;
    brandsService.add({
      name: newBrandForm.name,
      country: newBrandForm.country || 'Brasil',
      description: newBrandForm.description || '',
      featured: newBrandForm.featured ?? true,
      website: newBrandForm.website || ''
    });
    setNewBrandForm({ name: '', country: 'Brasil', description: '', featured: true, website: '' });
    showToast('Nova marca cadastrada com sucesso!');
  };

  // Coupon Management
  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponForm.code || !newCouponForm.discountValue) return;
    couponsService.add({
      code: newCouponForm.code,
      discountType: newCouponForm.discountType || 'percentage',
      discountValue: Number(newCouponForm.discountValue) || 10,
      minOrderValue: Number(newCouponForm.minOrderValue) || 100,
      active: true,
      validUntil: newCouponForm.validUntil || '2026-12-31'
    });
    setNewCouponForm({ code: '', discountType: 'percentage', discountValue: 10, minOrderValue: 100, active: true });
    showToast('Novo cupom de desconto ativado!');
  };

  // Media Management
  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMediaUrl || !newMediaName) return;
    mediaService.add({
      name: newMediaName,
      category: newMediaCat,
      url: newMediaUrl,
      size: 'Web'
    });
    setNewMediaUrl('');
    setNewMediaName('');
    showToast('Imagem adicionada à biblioteca de mídias!');
  };

  const handleCopyLink = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast('Link copiado para a área de transferência!');
  };

  // User Management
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

  // Filtered Products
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

  // Filtered Orders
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
      {/* Toast Feedback */}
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
                  Royal Supply & Studio Cockpit
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Master Checkout Online Toggle */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono">
              <Power className={`w-3.5 h-3.5 ${isOnlineCheckoutEnabled ? 'text-emerald-400' : 'text-zinc-500'}`} />
              <span className="text-zinc-400">Checkout:</span>
              <button
                onClick={handleToggleCheckoutMaster}
                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded cursor-pointer ${
                  isOnlineCheckoutEnabled ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' : 'bg-red-950 text-red-300 border border-red-500/40'
                }`}
              >
                {isOnlineCheckoutEnabled ? 'Online' : 'Pausado'}
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#1c1810] border border-[#c59b27]/40 text-[#c59b27] text-xs font-mono">
              <Shield className="w-3.5 h-3.5" />
              <span>{currentUser.name}</span>
            </div>

            <button
              onClick={onLogout}
              className="h-8 px-3 rounded-full border border-white/10 hover:border-red-400/40 bg-white/5 text-zinc-300 hover:text-red-400 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Sair do Sistema"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>

        </div>
      </header>

      {/* Main Container with Sidebar + Content */}
      <div className="flex-1 flex max-w-[1600px] w-full mx-auto">
        {/* Sidebar Nav (11 Modules) */}
        <aside className="w-64 border-r border-white/10 bg-[#090a0f] p-4 hidden md:flex flex-col justify-between shrink-0">
          <div className="space-y-1">
            <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 px-3 py-1.5">
              Gestão Principal
            </p>

            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-xs rounded transition-colors text-left cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-white/10 text-white font-semibold border-l-2 border-[#c59b27]'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
              }`}
            >
              <Sliders className="w-4 h-4 text-[#c59b27]" />
              <span>Visão Geral & Métricas</span>
            </button>

            <button
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded transition-colors text-left cursor-pointer ${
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
              className={`w-full flex items-center gap-3 px-3 py-2 text-xs rounded transition-colors text-left cursor-pointer ${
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
              className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded transition-colors text-left cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-white/10 text-white font-semibold border-l-2 border-[#c59b27]'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <Truck className="w-4 h-4 text-[#c59b27]" />
                <span>Pedidos & NF-e</span>
              </div>
              {pendingOrdersCount > 0 && (
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                  {pendingOrdersCount}
                </span>
              )}
            </button>

            <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 px-3 pt-3 pb-1">
              Estrutura & Vitrine
            </p>

            <button
              onClick={() => setActiveTab('categories')}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded transition-colors text-left cursor-pointer ${
                activeTab === 'categories'
                  ? 'bg-white/10 text-white font-semibold border-l-2 border-[#c59b27]'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <Layers className="w-4 h-4 text-[#c59b27]" />
                <span>Categorias & Seções</span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">
                {categories.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('brands')}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded transition-colors text-left cursor-pointer ${
                activeTab === 'brands'
                  ? 'bg-white/10 text-white font-semibold border-l-2 border-[#c59b27]'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <Award className="w-4 h-4 text-[#c59b27]" />
                <span>Marcas Oficiais</span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">
                {brands.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('home-manager')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-xs rounded transition-colors text-left cursor-pointer ${
                activeTab === 'home-manager'
                  ? 'bg-white/10 text-white font-semibold border-l-2 border-[#c59b27]'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
              }`}
            >
              <Globe className="w-4 h-4 text-[#c59b27]" />
              <span>Gerenciar Página Inicial</span>
            </button>

            <button
              onClick={() => setActiveTab('coupons')}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded transition-colors text-left cursor-pointer ${
                activeTab === 'coupons'
                  ? 'bg-white/10 text-white font-semibold border-l-2 border-[#c59b27]'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <Tag className="w-4 h-4 text-[#c59b27]" />
                <span>Cupons & Descontos</span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">
                {coupons.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('media')}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded transition-colors text-left cursor-pointer ${
                activeTab === 'media'
                  ? 'bg-white/10 text-white font-semibold border-l-2 border-[#c59b27]'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <ImageIcon className="w-4 h-4 text-[#c59b27]" />
                <span>Biblioteca de Mídias</span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">
                {mediaList.length}
              </span>
            </button>

            <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 px-3 pt-3 pb-1">
              Sistema & Acessos
            </p>

            <button
              onClick={() => setActiveTab('integrations')}
              className={`w-full flex items-center gap-3 px-3 py-2 text-xs rounded transition-colors text-left cursor-pointer ${
                activeTab === 'integrations'
                  ? 'bg-white/10 text-white font-semibold border-l-2 border-[#c59b27]'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
              }`}
            >
              <CreditCard className="w-4 h-4 text-[#c59b27]" />
              <span>Integrações & Pagamentos</span>
            </button>

            <button
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded transition-colors text-left cursor-pointer ${
                activeTab === 'users'
                  ? 'bg-white/10 text-white font-semibold border-l-2 border-[#c59b27]'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4 text-[#c59b27]" />
                <span>Gestão de Usuários</span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">
                {users.length}
              </span>
            </button>
          </div>

          <div className="pt-4 border-t border-white/10 text-[11px] text-zinc-500 font-light space-y-1">
            <div className="text-zinc-400 font-medium">Royal Supply v2.5 Admin</div>
            <div>Liberty Mall • Brasília - DF</div>
          </div>
        </aside>

        {/* Mobile Horizontal Navigation Tabs */}
        <div className="md:hidden flex overflow-x-auto w-full border-b border-white/10 bg-[#090a0f] p-2 gap-1 scrollbar-none text-xs">
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'products', label: `Produtos (${products.length})` },
            { id: 'new-product', label: '+ Novo' },
            { id: 'orders', label: `Pedidos (${orders.length})` },
            { id: 'categories', label: 'Categorias' },
            { id: 'brands', label: 'Marcas' },
            { id: 'home-manager', label: 'Página Inicial' },
            { id: 'coupons', label: 'Cupons' },
            { id: 'media', label: 'Mídias' },
            { id: 'integrations', label: 'Pagamentos' },
            { id: 'users', label: 'Usuários' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'new-product') setEditingProduct(null);
                setActiveTab(item.id as any);
              }}
              className={`px-3 py-1.5 whitespace-nowrap rounded ${
                activeTab === item.id ? 'bg-[#c59b27] text-black font-semibold' : 'text-zinc-400 bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-['Cinzel'] text-2xl sm:text-3xl text-white font-normal">
                    Visão Geral do Negócio
                  </h2>
                  <p className="text-xs text-zinc-400 font-light mt-1">
                    Métricas consolidadas em tempo real do e-commerce e estúdio Royal.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab('new-product')}
                    className="px-3.5 py-1.5 bg-white text-black font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Adicionar Produto</span>
                  </button>
                </div>
              </div>

              {/* Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 bg-[#0e1017] border border-white/10 space-y-2">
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

                <div className="p-5 bg-[#0e1017] border border-white/10 space-y-2">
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

                <div className="p-5 bg-[#0e1017] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-zinc-400 text-xs font-mono uppercase tracking-wider">
                    <span>Produtos Ativos</span>
                    <Package className="w-4 h-4 text-[#c59b27]" />
                  </div>
                  <div className="text-2xl font-bold font-mono text-white">
                    {products.length}
                  </div>
                  <div className="text-[11px] text-zinc-500">
                    {categories.length} categorias cadastradas
                  </div>
                </div>

                <div className="p-5 bg-[#0e1017] border border-white/10 space-y-2">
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

              {/* Quick Actions & Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-6 bg-[#0e1017] border border-white/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-['Cinzel'] text-lg text-white">
                      Últimos Pedidos
                    </h3>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-xs text-[#c59b27] hover:underline cursor-pointer"
                    >
                      Ver todos ({orders.length}) →
                    </button>
                  </div>

                  <div className="divide-y divide-white/5">
                    {orders.slice(0, 5).map((order) => (
                      <div key={order.id} className="py-3 flex items-center justify-between gap-4 text-xs">
                        <div>
                          <div className="font-mono font-bold text-white flex items-center gap-2">
                            <span>{order.orderNumber}</span>
                            <span className="text-[11px] font-normal text-zinc-400">• {order.customer.fullName}</span>
                          </div>
                          <div className="text-zinc-500 font-light text-[11px]">
                            {order.deliveryMethod === 'pickup_liberty' ? 'Retirada Liberty Mall' : 'Envio DF / Sedex'} • {order.items.length} itens
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono font-bold text-[#c59b27]">{formatPrice(order.total)}</div>
                          <span className={`inline-block px-2 py-0.5 text-[9.5px] uppercase font-mono rounded ${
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

                <div className="p-6 bg-[#0e1017] border border-white/10 space-y-4">
                  <h3 className="font-['Cinzel'] text-lg text-white">
                    Status da Operação
                  </h3>
                  <div className="space-y-3 text-xs">
                    <div className="flex items-center justify-between pb-2 border-b border-white/5">
                      <span className="text-zinc-400">Checkout Online:</span>
                      <span className={`font-mono font-bold ${isOnlineCheckoutEnabled ? 'text-emerald-400' : 'text-red-400'}`}>
                        {isOnlineCheckoutEnabled ? 'Ativo' : 'Pausado'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pb-2 border-b border-white/5">
                      <span className="text-zinc-400">Chave PIX:</span>
                      <span className="font-mono text-zinc-200">7c26beee-••••</span>
                    </div>
                    <div className="flex items-center justify-between pb-2 border-b border-white/5">
                      <span className="text-zinc-400">Marcas Parceiras:</span>
                      <span className="font-mono text-[#c59b27]">{brands.length} marcas</span>
                    </div>
                    <div className="flex items-center justify-between pb-2 border-b border-white/5">
                      <span className="text-zinc-400">Cupons Ativos:</span>
                      <span className="font-mono text-zinc-200">{coupons.filter(c => c.active).length} cupons</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Sede Liberty Mall:</span>
                      <span className="text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Aberta</span>
                      </span>
                    </div>
                  </div>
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
                    Gerencie inventário, especificações técnicas e disponibilidade de pronta entrega.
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

              {/* Products Table with Quick Quantity Controls */}
              <div className="border border-white/10 bg-[#0e1017] overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#141620] text-zinc-400 uppercase font-mono tracking-wider text-[10px] border-b border-white/10">
                    <tr>
                      <th className="py-3 px-4">Item</th>
                      <th className="py-3 px-4">Categoria</th>
                      <th className="py-3 px-4">Preço</th>
                      <th className="py-3 px-4">Estoque</th>
                      <th className="py-3 px-4">Status</th>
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
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => handleQuickStockChange(p, -1)}
                              className="w-5 h-5 flex items-center justify-center bg-white/5 hover:bg-white/20 text-zinc-300 rounded text-xs cursor-pointer"
                              title="Diminuir 1 un"
                            >
                              -
                            </button>
                            <span className={`font-mono text-xs w-10 text-center ${p.stockQuantity <= 3 ? 'text-amber-400 font-bold' : 'text-zinc-300'}`}>
                              {p.stockQuantity}
                            </span>
                            <button
                              onClick={() => handleQuickStockChange(p, 1)}
                              className="w-5 h-5 flex items-center justify-center bg-white/5 hover:bg-white/20 text-zinc-300 rounded text-xs cursor-pointer"
                              title="Aumentar 1 un"
                            >
                              +
                            </button>
                          </div>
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
                  Informe as especificações sanitárias ANVISA, imagem e preço para exibição no catálogo.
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
                      value={productForm.name || ''}
                      onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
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
                      value={productForm.brand || ''}
                      onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })}
                      placeholder="Ex: Dynamic Ink USA"
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-[#c59b27]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      Categoria
                    </label>
                    <select
                      value={productForm.category || 'tintas'}
                      onChange={(e) => setProductForm({ ...productForm, category: e.target.value as any })}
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
                      value={productForm.price || ''}
                      onChange={(e) => setProductForm({ ...productForm, price: parseFloat(e.target.value) || 0 })}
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
                      value={productForm.originalPrice || ''}
                      onChange={(e) => setProductForm({ ...productForm, originalPrice: parseFloat(e.target.value) || undefined })}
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
                      value={productForm.stockQuantity ?? 10}
                      onChange={(e) => setProductForm({ ...productForm, stockQuantity: parseInt(e.target.value) || 0 })}
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c59b27]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      URL da Imagem
                    </label>
                    <input
                      type="text"
                      value={productForm.image || ''}
                      onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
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
                      value={productForm.description || ''}
                      onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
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
                      value={productForm.specs?.anvisa || ''}
                      onChange={(e) => setProductForm({ ...productForm, specs: { ...productForm.specs, anvisa: e.target.value } })}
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
                      value={productForm.specs?.volume || ''}
                      onChange={(e) => setProductForm({ ...productForm, specs: { ...productForm.specs, volume: e.target.value } })}
                      placeholder="Ex: 240ml (8oz)"
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c59b27]"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-zinc-300">
                    <input
                      type="checkbox"
                      checked={productForm.inStock ?? true}
                      onChange={(e) => setProductForm({ ...productForm, inStock: e.target.checked })}
                      className="rounded accent-[#c59b27]"
                    />
                    <span>Produto Ativo para Venda</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer text-xs text-zinc-300">
                    <input
                      type="checkbox"
                      checked={productForm.isFeatured ?? false}
                      onChange={(e) => setProductForm({ ...productForm, isFeatured: e.target.checked })}
                      className="rounded accent-[#c59b27]"
                    />
                    <span>Destaque na Vitrine Inicial</span>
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

          {/* TAB 4: CATEGORIES & SECTIONS */}
          {activeTab === 'categories' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <h2 className="font-['Cinzel'] text-2xl text-white font-normal">
                  Departamentos & Seções da Loja
                </h2>
                <p className="text-xs text-zinc-400 font-light mt-0.5">
                  Organize a estrutura do catálogo e seções temáticas de supply e estúdio.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {categories.map((cat) => (
                  <div key={cat.id} className="p-5 bg-[#0e1017] border border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <Layers className="w-4 h-4 text-[#c59b27]" />
                        <h4 className="font-semibold text-white text-sm">{cat.name}</h4>
                      </div>
                      <button
                        onClick={() => {
                          categoriesService.toggleActive(cat.id);
                          showToast(`Status da categoria "${cat.name}" alterado.`);
                        }}
                        className={`px-2 py-0.5 text-[10px] font-mono uppercase rounded ${
                          cat.active ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' : 'bg-zinc-800 text-zinc-400'
                        }`}
                      >
                        {cat.active ? 'Visível' : 'Oculta'}
                      </button>
                    </div>
                    <p className="text-xs text-zinc-400 font-light leading-relaxed">
                      {cat.description}
                    </p>
                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 pt-2 border-t border-white/5">
                      <span>Slug: #{cat.slug}</span>
                      <span>Ordem: #{cat.order}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: BRANDS & MANUFACTURERS */}
          {activeTab === 'brands' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-['Cinzel'] text-2xl text-white font-normal">
                    Marcas Oficiais & Fabricantes
                  </h2>
                  <p className="text-xs text-zinc-400 font-light mt-0.5">
                    Curadoria de fornecedores internacionais e nacionais credenciados.
                  </p>
                </div>
              </div>

              {/* Add Brand Form */}
              <form onSubmit={handleAddBrand} className="p-5 bg-[#0e1017] border border-white/10 space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#c59b27] block">
                  Cadastrar Nova Marca Parceira
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Nome da Marca (ex: Kwadron)"
                    value={newBrandForm.name || ''}
                    onChange={(e) => setNewBrandForm({ ...newBrandForm, name: e.target.value })}
                    className="bg-[#13141d] border border-white/10 px-3 py-1.5 text-xs text-white placeholder-zinc-500"
                  />
                  <input
                    type="text"
                    placeholder="País de Origem (ex: Polônia)"
                    value={newBrandForm.country || ''}
                    onChange={(e) => setNewBrandForm({ ...newBrandForm, country: e.target.value })}
                    className="bg-[#13141d] border border-white/10 px-3 py-1.5 text-xs text-white placeholder-zinc-500"
                  />
                  <input
                    type="text"
                    placeholder="Website Oficial (opcional)"
                    value={newBrandForm.website || ''}
                    onChange={(e) => setNewBrandForm({ ...newBrandForm, website: e.target.value })}
                    className="bg-[#13141d] border border-white/10 px-3 py-1.5 text-xs text-white placeholder-zinc-500"
                  />
                </div>
                <div className="flex justify-between items-center pt-2">
                  <input
                    type="text"
                    placeholder="Descrição breve da marca e especialidade..."
                    value={newBrandForm.description || ''}
                    onChange={(e) => setNewBrandForm({ ...newBrandForm, description: e.target.value })}
                    className="flex-1 mr-3 bg-[#13141d] border border-white/10 px-3 py-1.5 text-xs text-white placeholder-zinc-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-white text-black font-semibold text-xs uppercase tracking-wider"
                  >
                    Adicionar Marca
                  </button>
                </div>
              </form>

              {/* Brands Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {brands.map((b) => (
                  <div key={b.id} className="p-4 bg-[#0e1017] border border-white/10 space-y-2 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-white text-sm">{b.name}</span>
                        <span className="text-[10px] font-mono text-zinc-500">{b.country}</span>
                      </div>
                      <p className="text-xs text-zinc-400 font-light mt-1.5 line-clamp-2">
                        {b.description}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
                      {b.website && (
                        <a href={b.website} target="_blank" rel="noreferrer" className="text-[#c59b27] hover:underline flex items-center gap-1 text-[11px]">
                          <span>Site oficial</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <button
                        onClick={() => {
                          brandsService.toggleFeatured(b.id);
                          showToast(`Destaque de "${b.name}" alterado.`);
                        }}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded cursor-pointer ${
                          b.featured ? 'bg-[#c59b27]/20 text-[#c59b27]' : 'text-zinc-500'
                        }`}
                      >
                        {b.featured ? '★ Destaque' : 'Normal'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: HOME MANAGER (PÁGINA PRINCIPAL) */}
          {activeTab === 'home-manager' && (
            <div className="max-w-3xl space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-['Cinzel'] text-2xl text-white font-normal">
                    Gerenciador da Página Inicial
                  </h2>
                  <p className="text-xs text-zinc-400 font-light mt-0.5">
                    Personalize títulos do Hero Banner, barra de avisos e checkout online.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleResetHomeConfig}
                  className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-zinc-300 text-xs border border-white/10 flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Restaurar Padrão</span>
                </button>
              </div>

              <form onSubmit={handleSaveHomeConfig} className="p-6 bg-[#0e1017] border border-white/10 space-y-5">
                {/* Hero Settings */}
                <div className="space-y-4">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#c59b27] pb-1 border-b border-white/10">
                    1. Hero Banner Principal
                  </h3>

                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      Badge Superior do Hero
                    </label>
                    <input
                      type="text"
                      value={homeConfig.heroBadge}
                      onChange={(e) => setHomeConfig({ ...homeConfig, heroBadge: e.target.value })}
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white"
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
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      Subtítulo Editorial
                    </label>
                    <textarea
                      rows={2}
                      value={homeConfig.heroSubtitle}
                      onChange={(e) => setHomeConfig({ ...homeConfig, heroSubtitle: e.target.value })}
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      Texto do Botão de Ação (CTA)
                    </label>
                    <input
                      type="text"
                      value={homeConfig.heroButtonText}
                      onChange={(e) => setHomeConfig({ ...homeConfig, heroButtonText: e.target.value })}
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                {/* Announcement Bar */}
                <div className="space-y-4 pt-4 border-t border-white/10">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#c59b27] pb-1 border-b border-white/10">
                    2. Barra de Avisos do Topo
                  </h3>

                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      Texto Promocional
                    </label>
                    <input
                      type="text"
                      value={homeConfig.announcementText}
                      onChange={(e) => setHomeConfig({ ...homeConfig, announcementText: e.target.value })}
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                {/* Contact & Hours */}
                <div className="space-y-4 pt-4 border-t border-white/10">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#c59b27] pb-1 border-b border-white/10">
                    3. Canais Oficiais & Sede
                  </h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                        WhatsApp (Número puro com DDD)
                      </label>
                      <input
                        type="text"
                        value={homeConfig.whatsappNumber}
                        onChange={(e) => setHomeConfig({ ...homeConfig, whatsappNumber: e.target.value })}
                        className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white"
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
                        className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      Endereço da Sede no Liberty Mall
                    </label>
                    <input
                      type="text"
                      value={homeConfig.storeAddress}
                      onChange={(e) => setHomeConfig({ ...homeConfig, storeAddress: e.target.value })}
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white"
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
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-zinc-200 transition-colors cursor-pointer"
                >
                  Salvar Todas as Configurações da Home
                </button>
              </form>
            </div>
          )}

          {/* TAB 7: ORDERS & NF-E */}
          {activeTab === 'orders' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-['Cinzel'] text-2xl text-white font-normal">
                    Gestão de Pedidos, Despacho & NF-e
                  </h2>
                  <p className="text-xs text-zinc-400 font-light mt-0.5">
                    Controle de entregas no Liberty Mall, Sedex e emissão de notas fiscais.
                  </p>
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
                  <option value="cancelled">Cancelado</option>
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
                          Rastreamento Sedex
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
                      </div>
                    </div>

                    {/* Order Action Buttons: DANFE and WhatsApp Notify */}
                    <div className="pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono text-zinc-500">Itens:</span>
                        {order.items.map((it, idx) => (
                          <span key={idx} className="text-xs text-zinc-300 bg-white/5 px-2 py-0.5 rounded">
                            {it.quantity}x {it.name}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedNfeOrder(order)}
                          className="px-3 py-1 bg-[#161824] hover:bg-[#202336] text-amber-300 border border-amber-500/30 text-xs flex items-center gap-1.5 cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Espelho DANFE (NF-e)</span>
                        </button>

                        <button
                          onClick={() => handleSendWhatsAppNotification(order)}
                          className="px-3 py-1 bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-500/40 text-xs flex items-center gap-1.5 cursor-pointer"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Notificar no WhatsApp</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: COUPONS & PROMOTIONS */}
          {activeTab === 'coupons' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div>
                <h2 className="font-['Cinzel'] text-2xl text-white font-normal">
                  Cupons & Campanhas Promocionais
                </h2>
                <p className="text-xs text-zinc-400 font-light mt-0.5">
                  Crie códigos de desconto percentuais ou de valor fixo para o checkout.
                </p>
              </div>

              {/* Add Coupon Form */}
              <form onSubmit={handleAddCoupon} className="p-5 bg-[#0e1017] border border-white/10 space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#c59b27] block">
                  Criar Novo Cupom
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Código (ex: LIBERTY15)"
                    value={newCouponForm.code || ''}
                    onChange={(e) => setNewCouponForm({ ...newCouponForm, code: e.target.value.toUpperCase() })}
                    className="bg-[#13141d] border border-white/10 px-3 py-1.5 text-xs text-white uppercase font-mono"
                  />

                  <select
                    value={newCouponForm.discountType}
                    onChange={(e) => setNewCouponForm({ ...newCouponForm, discountType: e.target.value as any })}
                    className="bg-[#13141d] border border-white/10 px-3 py-1.5 text-xs text-zinc-200"
                  >
                    <option value="percentage">Porcentagem (%)</option>
                    <option value="fixed">Valor Fixo (R$)</option>
                  </select>

                  <input
                    type="number"
                    required
                    placeholder="Valor do Desconto"
                    value={newCouponForm.discountValue || ''}
                    onChange={(e) => setNewCouponForm({ ...newCouponForm, discountValue: parseFloat(e.target.value) || 0 })}
                    className="bg-[#13141d] border border-white/10 px-3 py-1.5 text-xs text-white font-mono"
                  />

                  <input
                    type="number"
                    placeholder="Pedido Mínimo (R$)"
                    value={newCouponForm.minOrderValue || ''}
                    onChange={(e) => setNewCouponForm({ ...newCouponForm, minOrderValue: parseFloat(e.target.value) || 0 })}
                    className="bg-[#13141d] border border-white/10 px-3 py-1.5 text-xs text-white font-mono"
                  />
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    className="px-5 py-2 bg-white text-black font-semibold text-xs uppercase tracking-wider"
                  >
                    Ativar Cupom
                  </button>
                </div>
              </form>

              {/* Coupons Table */}
              <div className="border border-white/10 bg-[#0e1017] overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#141620] text-zinc-400 uppercase font-mono tracking-wider text-[10px] border-b border-white/10">
                    <tr>
                      <th className="py-3 px-4">Código</th>
                      <th className="py-3 px-4">Desconto</th>
                      <th className="py-3 px-4">Pedido Mínimo</th>
                      <th className="py-3 px-4">Usos</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Ação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {coupons.map((c) => (
                      <tr key={c.id} className="hover:bg-white/[0.02]">
                        <td className="py-3 px-4 font-mono font-bold text-[#c59b27]">
                          {c.code}
                        </td>
                        <td className="py-3 px-4 font-mono text-white">
                          {c.discountType === 'percentage' ? `${c.discountValue}% OFF` : `R$ ${c.discountValue},00 OFF`}
                        </td>
                        <td className="py-3 px-4 font-mono text-zinc-400">
                          {c.minOrderValue ? formatPrice(c.minOrderValue) : 'Sem mínimo'}
                        </td>
                        <td className="py-3 px-4 font-mono text-zinc-400">
                          {c.usageCount} pedidos
                        </td>
                        <td className="py-3 px-4">
                          <button
                            onClick={() => {
                              couponsService.toggleActive(c.id);
                              showToast(`Cupom "${c.code}" ${!c.active ? 'ativado' : 'pausado'}.`);
                            }}
                            className={`px-2 py-0.5 text-[10px] font-mono uppercase rounded ${
                              c.active ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' : 'bg-zinc-800 text-zinc-400'
                            }`}
                          >
                            {c.active ? 'Ativo' : 'Pausado'}
                          </button>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => {
                              couponsService.delete(c.id);
                              showToast(`Cupom "${c.code}" excluído.`);
                            }}
                            className="p-1 text-zinc-500 hover:text-red-400"
                            title="Excluir Cupom"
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

          {/* TAB 9: MEDIA LIBRARY */}
          {activeTab === 'media' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-['Cinzel'] text-2xl text-white font-normal">
                    Biblioteca de Mídias & Fotografias
                  </h2>
                  <p className="text-xs text-zinc-400 font-light mt-0.5">
                    Banco de imagens do estúdio, tatuagens realistas e produtos para vinculação direta.
                  </p>
                </div>
              </div>

              {/* Add Media Form */}
              <form onSubmit={handleAddMedia} className="p-5 bg-[#0e1017] border border-white/10 space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#c59b27] block">
                  Adicionar Nova Imagem / Asset
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Nome descritivo da imagem"
                    value={newMediaName}
                    onChange={(e) => setNewMediaName(e.target.value)}
                    className="bg-[#13141d] border border-white/10 px-3 py-1.5 text-xs text-white"
                  />
                  <select
                    value={newMediaCat}
                    onChange={(e) => setNewMediaCat(e.target.value as any)}
                    className="bg-[#13141d] border border-white/10 px-3 py-1.5 text-xs text-zinc-200"
                  >
                    <option value="products">Produtos & Embalagens</option>
                    <option value="tattoos">Tatuagens Realistas</option>
                    <option value="piercings">Piercings & Titânio</option>
                    <option value="studio">Estúdio & Bancadas</option>
                    <option value="banners">Banners & Logotipos</option>
                  </select>
                  <input
                    type="text"
                    required
                    placeholder="URL ou Caminho (/products/exemplo.jpg)"
                    value={newMediaUrl}
                    onChange={(e) => setNewMediaUrl(e.target.value)}
                    className="bg-[#13141d] border border-white/10 px-3 py-1.5 text-xs text-white"
                  />
                </div>
                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    className="px-5 py-2 bg-white text-black font-semibold text-xs uppercase tracking-wider"
                  >
                    Salvar na Biblioteca
                  </button>
                </div>
              </form>

              {/* Filter by Category */}
              <div className="flex gap-2 overflow-x-auto pb-2 text-xs">
                {(['all', 'products', 'tattoos', 'piercings', 'studio', 'banners'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setMediaCategory(cat)}
                    className={`px-3 py-1 rounded capitalize font-mono text-[11px] ${
                      mediaCategory === cat ? 'bg-white text-black font-bold' : 'bg-white/5 text-zinc-400'
                    }`}
                  >
                    {cat === 'all' ? 'Todas as Mídias' : cat}
                  </button>
                ))}
              </div>

              {/* Media Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {mediaList
                  .filter((m) => mediaCategory === 'all' || m.category === mediaCategory)
                  .map((item) => (
                    <div key={item.id} className="p-3 bg-[#0e1017] border border-white/10 space-y-2 flex flex-col justify-between group">
                      <div className="aspect-square bg-[#13141d] overflow-hidden flex items-center justify-center border border-white/5">
                        <img
                          src={item.url}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div>
                        <div className="font-semibold text-white text-xs truncate" title={item.name}>
                          {item.name}
                        </div>
                        <div className="text-[10px] font-mono text-zinc-500 uppercase">{item.category}</div>
                      </div>
                      <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                        <button
                          onClick={() => handleCopyLink(item.url)}
                          className="text-[11px] text-[#c59b27] hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <Copy className="w-3 h-3" />
                          <span>Copiar URL</span>
                        </button>
                        <button
                          onClick={() => {
                            mediaService.delete(item.id);
                            showToast('Imagem removida.');
                          }}
                          className="text-zinc-500 hover:text-red-400 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* TAB 10: INTEGRATIONS & PAYMENTS */}
          {activeTab === 'integrations' && (
            <div className="max-w-2xl space-y-6 animate-in fade-in duration-200">
              <div>
                <h2 className="font-['Cinzel'] text-2xl text-white font-normal">
                  Integrações, Pagamentos & Pix
                </h2>
                <p className="text-xs text-zinc-400 font-light mt-0.5">
                  Configure a chave Pix oficial, desconto à vista e gateways da loja.
                </p>
              </div>

              <div className="p-6 bg-[#0e1017] border border-white/10 space-y-5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#c59b27] pb-1 border-b border-white/10">
                  Configuração do PIX Oficial
                </h3>

                <div className="space-y-3 text-xs">
                  <div className="space-y-1">
                    <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                      Chave PIX da Empresa
                    </label>
                    <input
                      type="text"
                      defaultValue="7c26beee-4e8d-4015-a28d-652e124fc65f"
                      className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white font-mono"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                        Titular da Conta
                      </label>
                      <input
                        type="text"
                        defaultValue="Royal Arte e Joias Ltda"
                        className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10.5px] uppercase tracking-widest text-zinc-400 font-mono">
                        Desconto no PIX (%)
                      </label>
                      <input
                        type="number"
                        defaultValue={5}
                        className="w-full bg-[#13141d] border border-white/10 px-3 py-2 text-xs text-white font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-3">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#c59b27] pb-1 border-b border-white/10">
                    Status dos Canais & APIs
                  </h3>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between p-3 bg-white/5 border border-white/5">
                      <div className="flex items-center gap-2">
                        <QrCode className="w-4 h-4 text-emerald-400" />
                        <div>
                          <div className="font-semibold text-white">PIX Instantâneo</div>
                          <div className="text-[11px] text-zinc-400">QR Code e Chave Copia e Cola</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                        Conectado
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-white/5 border border-white/5">
                      <div className="flex items-center gap-2">
                        <Truck className="w-4 h-4 text-blue-400" />
                        <div>
                          <div className="font-semibold text-white">Correios / Sedex Express</div>
                          <div className="text-[11px] text-zinc-400">Cálculo de frete e rastreio automático</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-500/40">
                        Ativo
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-white/5 border border-white/5">
                      <div className="flex items-center gap-2">
                        <MessageCircle className="w-4 h-4 text-emerald-400" />
                        <div>
                          <div className="font-semibold text-white">WhatsApp Business API</div>
                          <div className="text-[11px] text-zinc-400">Notificações automáticas de pedidos</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                        Pronto
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => showToast('Parâmetros de pagamento salvos com sucesso!')}
                  className="px-6 py-2.5 bg-white text-black font-semibold text-xs uppercase tracking-widest hover:bg-zinc-200 transition-colors cursor-pointer"
                >
                  Salvar Parâmetros de Pagamento
                </button>
              </div>
            </div>
          )}

          {/* TAB 11: USERS & ACCESS MANAGEMENT */}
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

      {/* =========================================================
          MODAL: ESPELHO DANFE (NF-e) SIMULADA
          Exibido quando o lojista clica em "Espelho DANFE" no pedido.
          ========================================================= */}
      {selectedNfeOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
          <div 
            className="w-full max-w-4xl bg-white text-black p-6 sm:p-8 shadow-2xl relative my-auto font-sans print:p-0"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Action Bar (Top) */}
            <div className="flex items-center justify-between pb-4 border-b border-neutral-300 mb-6 print:hidden">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-600" />
                <span className="font-bold text-sm uppercase tracking-wider font-mono">
                  Documento Auxiliar da Nota Fiscal Eletrônica (DANFE)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 bg-neutral-900 hover:bg-neutral-800 text-white rounded text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Imprimir / Salvar PDF</span>
                </button>
                <button
                  onClick={() => setSelectedNfeOrder(null)}
                  className="p-1.5 text-neutral-500 hover:text-neutral-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* DANFE Box */}
            <div className="border border-neutral-900 p-4 space-y-4 text-xs">
              {/* Header Grid */}
              <div className="grid grid-cols-12 border-b border-neutral-900 pb-3 gap-4">
                <div className="col-span-4 border-r border-neutral-900 pr-3">
                  <h4 className="font-bold text-sm tracking-wide">ROYAL ARTE E JOIAS LTDA</h4>
                  <p className="text-[11px] text-neutral-600">ROYAL TATTOO SUPPLY</p>
                  <p className="text-[10px] text-neutral-600 mt-1">
                    SCN Q 2 Bloco D, Shopping Liberty Mall - Asa Norte<br />
                    Brasília - DF • CEP 70077-900<br />
                    Tel: (61) 99664-9937
                  </p>
                </div>

                <div className="col-span-3 text-center border-r border-neutral-900 pr-3 flex flex-col justify-center">
                  <div className="font-bold text-base tracking-widest">DANFE</div>
                  <div className="text-[10px] text-neutral-600">DOCUMENTO AUXILIAR DA NF-e</div>
                  <div className="text-[11px] font-mono mt-1">0 - ENTRADA<br />1 - SAÍDA: <strong>1</strong></div>
                  <div className="font-bold font-mono text-xs mt-1">Nº {selectedNfeOrder.orderNumber.replace(/\D/g, '').slice(0, 6) || '001429'}</div>
                  <div className="text-[10px] font-mono">SÉRIE 1</div>
                </div>

                <div className="col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="text-[9px] uppercase font-mono text-neutral-500">CHAVE DE ACESSO NF-E (44 DÍGITOS)</div>
                    <div className="font-mono text-[10.5px] font-bold tracking-wider break-all bg-neutral-100 p-1.5 border border-neutral-300">
                      5326 0954 1289 3000 0144 5500 1000 0142 9118 7492 8192
                    </div>
                  </div>
                  <div className="text-[9.5px] text-neutral-600 pt-1">
                    Consulta de autenticidade no portal nacional da NF-e www.nfe.fazenda.gov.br
                  </div>
                </div>
              </div>

              {/* Destinatário */}
              <div className="border border-neutral-900 p-2.5 space-y-1.5">
                <div className="font-bold text-[10px] uppercase font-mono tracking-wider border-b border-neutral-300 pb-1">
                  DESTINATÁRIO / REMETENTE
                </div>
                <div className="grid grid-cols-3 gap-2 text-[11px]">
                  <div><strong>NOME:</strong> {selectedNfeOrder.customer.fullName}</div>
                  <div><strong>CPF:</strong> {selectedNfeOrder.customer.cpf || '045.***.***-90'}</div>
                  <div><strong>DATA EMISSÃO:</strong> {new Date(selectedNfeOrder.createdAt).toLocaleDateString('pt-BR')}</div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-[11px]">
                  <div><strong>ENDEREÇO:</strong> {selectedNfeOrder.customer.street}, {selectedNfeOrder.customer.number}</div>
                  <div><strong>BAIRRO:</strong> {selectedNfeOrder.customer.neighborhood}</div>
                  <div><strong>CEP:</strong> {selectedNfeOrder.customer.cep}</div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-[11px]">
                  <div><strong>MUNICÍPIO:</strong> {selectedNfeOrder.customer.city}</div>
                  <div><strong>UF:</strong> {selectedNfeOrder.customer.state}</div>
                  <div><strong>TELEFONE:</strong> {selectedNfeOrder.customer.phone}</div>
                </div>
              </div>

              {/* Itens da Nota */}
              <div className="border border-neutral-900">
                <table className="w-full text-[11px] text-left">
                  <thead className="bg-neutral-100 border-b border-neutral-900 font-mono text-[9.5px]">
                    <tr>
                      <th className="p-1.5">CÓD</th>
                      <th className="p-1.5">DESCRIÇÃO DOS PRODUTOS / SERVIÇOS</th>
                      <th className="p-1.5">NCM</th>
                      <th className="p-1.5">QTD</th>
                      <th className="p-1.5">VALOR UNIT</th>
                      <th className="p-1.5 text-right">VALOR TOTAL</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200">
                    {selectedNfeOrder.items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="p-1.5 font-mono">00{idx + 1}</td>
                        <td className="p-1.5">{item.name}</td>
                        <td className="p-1.5 font-mono">3204.17.00</td>
                        <td className="p-1.5 font-mono">{item.quantity} un</td>
                        <td className="p-1.5 font-mono">{formatPrice(item.price)}</td>
                        <td className="p-1.5 font-mono font-bold text-right">{formatPrice(item.price * item.quantity)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Cálculo do Imposto */}
              <div className="grid grid-cols-4 border border-neutral-900 p-2 text-center text-[10.5px]">
                <div className="border-r border-neutral-300">
                  <div className="text-[9px] uppercase text-neutral-500 font-mono">BASE CÁLCULO ICMS</div>
                  <div className="font-mono font-bold">{formatPrice(selectedNfeOrder.subtotal)}</div>
                </div>
                <div className="border-r border-neutral-300">
                  <div className="text-[9px] uppercase text-neutral-500 font-mono">VALOR DO ICMS</div>
                  <div className="font-mono font-bold">R$ 0,00 (Simples)</div>
                </div>
                <div className="border-r border-neutral-300">
                  <div className="text-[9px] uppercase text-neutral-500 font-mono">FRETE</div>
                  <div className="font-mono font-bold">{formatPrice(selectedNfeOrder.shipping)}</div>
                </div>
                <div>
                  <div className="text-[9px] uppercase text-neutral-500 font-mono">VALOR TOTAL NOTA</div>
                  <div className="font-mono font-bold text-sm text-neutral-900">{formatPrice(selectedNfeOrder.total)}</div>
                </div>
              </div>

              {/* Informações Complementares */}
              <div className="border border-neutral-900 p-2 text-[9.5px] text-neutral-600 space-y-0.5">
                <div><strong>DADOS ADICIONAIS:</strong> Documento emitido por ME ou EPP optante pelo Simples Nacional.</div>
                <div>Entrega: {selectedNfeOrder.deliveryMethod === 'pickup_liberty' ? 'Retirada no Shopping Liberty Mall' : 'Sedex / Motoboy Express DF'}.</div>
                <div>Forma de Pagamento: {selectedNfeOrder.paymentMethod.toUpperCase()}. Pedido Nº {selectedNfeOrder.orderNumber}.</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
