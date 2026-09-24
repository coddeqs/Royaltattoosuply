import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { BenefitsBar } from './components/BenefitsBar';
import { WixShowcaseSection } from './components/WixShowcaseSection';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { StudioCoworkingSection } from './components/StudioCoworkingSection';
import { CustomerDashboard } from './components/CustomerDashboard';
import { AdminModal } from './components/AdminModal';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { Footer } from './components/Footer';
import { SitePreloader } from './components/SitePreloader';
import { CookieBanner } from './components/CookieBanner';
import { ProductItem, ProductCategory, CartItem, HomePageConfig } from './types';
import { productsService } from './services/productsService';
import { 
  ArrowUpDown, 
  CheckCircle2, 
  ArrowUp, 
  X,
  Search,
  Filter
} from 'lucide-react';

export function App() {
  const [products, setProducts] = useState<ProductItem[]>(() => productsService.getAll());
  const [homeConfig, setHomeConfig] = useState<HomePageConfig>(() => productsService.getHomePageConfig());
  const [currentView, setCurrentView] = useState<'store' | 'customer'>('store');

  // Subscriptions to products service
  useEffect(() => {
    const unsubProd = productsService.subscribe((list) => setProducts(list));
    const unsubConf = productsService.subscribeHomePageConfig((conf) => setHomeConfig(conf));
    return () => {
      unsubProd();
      unsubConf();
    };
  }, []);

  // Cart State (Persisted in localStorage)
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('royal_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('royal_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  // Filtering & Search
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('todos');
  const [selectedBrand, setSelectedBrand] = useState<string>('Todas');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'default' | 'price_asc' | 'price_desc' | 'name'>('default');

  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  // Toast notification
  const [toast, setToast] = useState<string | null>(null);

  // Scroll Progress & Back to Top
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress((window.scrollY / total) * 100);
      }
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId: string) => {
    if (currentView !== 'store') {
      setCurrentView('store');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Cart actions
  const handleAddToCart = (product: ProductItem, quantity: number = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });

    setToast(`"${product.name}" adicionado à sacola.`);
    setTimeout(() => setToast(null), 3000);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalCartCount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  }, [cart]);

  // Unique brands
  const brands = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => set.add(p.brand));
    return ['Todas', ...Array.from(set).sort()];
  }, [products]);

  // Categories list
  const categoryTabs: { id: ProductCategory; label: string }[] = [
    { id: 'todos', label: 'Todos os Produtos' },
    { id: 'tintas', label: 'Tintas & Pigmentos' },
    { id: 'cartuchos', label: 'Cartuchos Cirúrgicos' },
    { id: 'biosseguranca', label: 'Biossegurança & EPIs' },
    { id: 'cuidados', label: 'Cuidados & Transfers' },
    { id: 'acessorios', label: 'Acessórios & Treino' },
    { id: 'coworking', label: 'Bancadas & Espaço' },
  ];

  // Filtered & Sorted Catalog
  const filteredProducts = useMemo(() => {
    let list = [...products];

    // Category filter
    if (selectedCategory !== 'todos') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    // Brand filter
    if (selectedBrand !== 'Todas') {
      list = list.filter((p) => p.brand === selectedBrand);
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Sort
    if (sortBy === 'price_asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [products, selectedCategory, selectedBrand, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-[#08090c] text-[#f3f4f6] flex flex-col relative selection:bg-[#c59b27]/30 selection:text-white">
      {/* Site Preloader */}
      <SitePreloader />

      {/* Top Scroll Indicator */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-[#c59b27] z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Toast Notification (Minimalist) */}
      {toast && (
        <div className="fixed top-20 right-6 z-50 max-w-sm px-4 py-3 bg-[#11131a] border border-white/20 text-xs text-white shadow-2xl flex items-center gap-3 animate-in slide-in-from-top duration-300">
          <CheckCircle2 className="w-4 h-4 text-[#c59b27] flex-shrink-0" />
          <span className="font-light">{toast}</span>
          <button onClick={() => setToast(null)} className="ml-auto text-zinc-500 hover:text-white">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Header */}
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          handleNavigateSection('catalogo');
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenAdmin={() => setIsAdminOpen(true)}
        homeConfig={homeConfig}
        onNavigateSection={handleNavigateSection}
      />

      {currentView === 'customer' ? (
        <CustomerDashboard onBackToStore={() => setCurrentView('store')} />
      ) : (
        <main className="flex-1 w-full">
          {/* 1. Hero Banner: Full-Bleed Parallax Strip */}
          <HeroBanner
            homeConfig={homeConfig}
            onExploreClick={() => handleNavigateSection('catalogo')}
            onCoworkingClick={() => handleNavigateSection('studio-coworking')}
            onNavigateSection={handleNavigateSection}
          />

          {/* 2. Benefits Bar */}
          <BenefitsBar />

          {/* 3. Full-Width Strips from Wix (Artes Exclusivas, Piercing, Cursos) */}
          <WixShowcaseSection homeConfig={homeConfig} />

          {/* 4. Full-Width Supply Catalog Section (Produtos para Tatuagem) */}
          <section id="catalogo" className="w-full py-20 px-6 sm:px-12 max-w-[1440px] mx-auto scroll-mt-20">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-white/10">
              <div>
                <p className="text-[11px] tracking-[0.3em] uppercase text-[#c59b27] font-medium mb-2">
                  Distribuidora Oficial • Royal Supply
                </p>
                <h2 className="font-['Cinzel'] text-3xl sm:text-4xl font-normal text-white tracking-[0.08em]">
                  PRODUTOS PARA TATUAGEM
                </h2>
              </div>
              <div className="text-xs text-zinc-400 font-mono">
                {filteredProducts.length} itens disponíveis para envio imediato
              </div>
            </div>

            {/* Department Category Text Tabs */}
            <div className="flex items-center gap-6 overflow-x-auto pb-4 mb-8 border-b border-white/5 scrollbar-none text-xs uppercase tracking-[0.15em] font-medium text-zinc-400">
              {categoryTabs.map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`pb-2 whitespace-nowrap transition-colors relative cursor-pointer ${
                      isActive ? 'text-white font-semibold' : 'hover:text-zinc-200'
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#c59b27]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Filter & Sort Utility Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4">
              {/* Brands Filter */}
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-none text-xs">
                <span className="text-zinc-500 uppercase tracking-widest font-mono text-[10px] mr-1">
                  Marca:
                </span>
                {brands.map((b) => (
                  <button
                    key={b}
                    onClick={() => setSelectedBrand(b)}
                    className={`px-3 py-1 rounded transition-colors cursor-pointer text-xs ${
                      selectedBrand === b
                        ? 'bg-white text-black font-semibold'
                        : 'text-zinc-400 hover:text-white bg-zinc-900/60 border border-white/5'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span className="uppercase tracking-widest font-mono text-[10px]">Ordenar por:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-[#10121a] border border-white/10 rounded px-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-[#c59b27] cursor-pointer"
                >
                  <option value="default">Relevância</option>
                  <option value="price_asc">Menor Preço</option>
                  <option value="price_desc">Maior Preço</option>
                  <option value="name">Ordem Alfabética</option>
                </select>
              </div>
            </div>

            {/* Products Grid (Expansive 4-column layout) */}
            {filteredProducts.length === 0 ? (
              <div className="py-24 text-center space-y-4 border border-white/5 bg-[#0b0c10] p-12">
                <Search className="w-8 h-8 text-zinc-600 mx-auto" />
                <h3 className="text-base font-normal text-white">Nenhum produto encontrado</h3>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto font-light">
                  Tente alterar os termos de busca ou selecionar outra categoria.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('todos');
                    setSelectedBrand('Todas');
                    setSearchQuery('');
                  }}
                  className="px-6 py-2.5 bg-white text-black text-xs uppercase tracking-widest font-semibold hover:bg-zinc-200 transition-colors"
                >
                  Limpar Filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={setSelectedProduct}
                    onAddToCart={(p) => handleAddToCart(p, 1)}
                  />
                ))}
              </div>
            )}
          </section>

          {/* 5. Full-Width Strip: Studio, Coworking & Localização */}
          <StudioCoworkingSection homeConfig={homeConfig} />
        </main>
      )}

      {/* Footer */}
      <Footer homeConfig={homeConfig} onNavigateSection={handleNavigateSection} />

      {/* Cookie Banner */}
      <CookieBanner />

      {/* WhatsApp Float */}
      <WhatsAppFloat homeConfig={homeConfig} />

      {/* Back to Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 z-40 p-3 bg-[#11131a] border border-white/20 text-white hover:text-[#c59b27] hover:border-[#c59b27] transition-all cursor-pointer shadow-2xl"
          title="Voltar ao Topo"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Modals & Drawers */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        whatsappNumber={homeConfig.whatsappNumber}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
        whatsappNumber={homeConfig.whatsappNumber}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onOrderCompleted={handleClearCart}
        homeConfig={homeConfig}
      />

      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        homeConfig={homeConfig}
      />
    </div>
  );
}
