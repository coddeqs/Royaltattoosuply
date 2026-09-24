import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { BenefitsBar } from './components/BenefitsBar';
import { CircularCategoryShowcase } from './components/CircularCategoryShowcase';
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
import { FloatingParticlesBackground } from './components/FloatingParticlesBackground';
import { ProductItem, ProductCategory, CartItem, HomePageConfig } from './types';
import { productsService } from './services/productsService';
import { 
  Sparkles, 
  Filter, 
  ArrowUpDown, 
  CheckCircle2, 
  ArrowUp, 
  Flame, 
  X,
  Search,
  Package
} from 'lucide-react';

export function App() {
  const [products, setProducts] = useState<ProductItem[]>(() => productsService.getAll());
  const [homeConfig, setHomeConfig] = useState<HomePageConfig>(() => productsService.getHomePageConfig());
  const [currentView, setCurrentView] = useState<'store' | 'customer'>('store');

  // Subscribe to updates from products service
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

  // Filtering & Search State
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
      setShowBackToTop(window.scrollY > 400);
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

    setToast(`"${product.name}" adicionado à sacola!`);
    setTimeout(() => setToast(null), 3500);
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

  // Featured / Best Sellers products
  const bestSellers = useMemo(() => {
    return products.filter((p) => p.isBestSeller || p.isFeatured).slice(0, 4);
  }, [products]);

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
    <div className="min-h-screen bg-[#090a0f] text-[#f3f4f6] flex flex-col relative selection:bg-[#d4af37]/30 selection:text-[#fef08a]">
      {/* Site Preloader */}
      <SitePreloader />

      {/* Ambient Floating Particles */}
      <FloatingParticlesBackground />

      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-[#8c6d15] via-[#d4af37] to-[#f5d77f] z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 right-4 z-50 max-w-sm p-4 rounded-2xl bg-[#121422] border border-[#c59b27]/40 text-xs text-white shadow-2xl flex items-center gap-3 animate-in slide-in-from-top duration-300">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <span className="font-medium">{toast}</span>
          <button onClick={() => setToast(null)} className="ml-auto text-zinc-400 hover:text-white">
            <X className="w-4 h-4" />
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
        <main className="flex-1 relative z-10">
          {/* Hero Banner with uploaded logo & Wix background */}
          <HeroBanner
            homeConfig={homeConfig}
            onExploreClick={() => handleNavigateSection('catalogo')}
            onCoworkingClick={() => handleNavigateSection('studio-coworking')}
            onNavigateSection={handleNavigateSection}
          />

          {/* Benefits Bar */}
          <BenefitsBar />

          {/* Circular Category Showcase */}
          <CircularCategoryShowcase
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              handleNavigateSection('catalogo');
            }}
            onSelectSection={handleNavigateSection}
          />

          {/* Signature Showcases from Wix: Artes Exclusivas, Piercing e Cursos */}
          <WixShowcaseSection homeConfig={homeConfig} />

          {/* Best Sellers Section */}
          {bestSellers.length > 0 && selectedCategory === 'todos' && !searchQuery && (
            <section className="py-14 px-4 sm:px-6 max-w-7xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#c59b27] font-semibold mb-1">
                    <Flame className="w-4 h-4 text-amber-500 fill-current" />
                    <span>Mais Procurados pelos Tatuadores</span>
                  </div>
                  <h2 className="font-['Cinzel'] text-2xl sm:text-3xl font-bold text-white">
                    Destaques de Elite da Loja
                  </h2>
                </div>
                <button
                  onClick={() => handleNavigateSection('catalogo')}
                  className="text-xs text-amber-300 hover:text-amber-200 font-bold uppercase tracking-wider transition-colors"
                >
                  Ver todos os suprimentos →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {bestSellers.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={setSelectedProduct}
                    onAddToCart={(p) => handleAddToCart(p, 1)}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Full Catalog Section: Produtos para Tatuagem */}
          <section id="catalogo" className="py-14 px-4 sm:px-6 max-w-7xl mx-auto scroll-mt-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#c59b27] font-semibold mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#f5d77f]" />
                  <span>Produtos para Tatuagem & Piercing</span>
                </div>
                <h2 className="font-['Cinzel'] text-2xl sm:text-3xl font-bold text-white">
                  Vitrine Oficial Royal Tattoo Supply
                </h2>
              </div>
              <div className="text-xs text-zinc-400 font-mono">
                Exibindo <strong className="text-amber-300">{filteredProducts.length}</strong> produtos
              </div>
            </div>

            {/* Filter Bar */}
            <div className="p-4 rounded-2xl bg-[#10121a] border border-zinc-800/80 mb-8 flex flex-wrap items-center justify-between gap-4">
              {/* Brands Filter */}
              <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1 sm:pb-0 scrollbar-none">
                <span className="text-xs text-zinc-400 font-medium flex items-center gap-1 mr-1">
                  <Filter className="w-3.5 h-3.5 text-[#c59b27]" />
                  Marca:
                </span>
                {brands.map((b) => (
                  <button
                    key={b}
                    onClick={() => setSelectedBrand(b)}
                    className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                      selectedBrand === b
                        ? 'bg-zinc-800 text-amber-300 font-bold border border-amber-500/40'
                        : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>

              {/* Sorting */}
              <div className="flex items-center gap-2 ml-auto">
                <span className="text-xs text-zinc-400 font-medium flex items-center gap-1">
                  <ArrowUpDown className="w-3.5 h-3.5 text-[#c59b27]" />
                  Ordenar:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-[#161826] border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-amber-400"
                >
                  <option value="default">Relevância</option>
                  <option value="price_asc">Menor Preço</option>
                  <option value="price_desc">Maior Preço</option>
                  <option value="name">Nome (A - Z)</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-zinc-900 mx-auto flex items-center justify-center border border-zinc-800">
                  <Search className="w-8 h-8 text-zinc-600" />
                </div>
                <h3 className="text-base font-bold text-zinc-200">Nenhum produto encontrado</h3>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                  Não encontramos produtos correspondentes ao filtro ou busca selecionada. Tente limpar os filtros.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('todos');
                    setSelectedBrand('Todas');
                    setSearchQuery('');
                  }}
                  className="px-5 py-2 rounded-xl bg-amber-500/20 text-amber-300 text-xs font-semibold hover:bg-amber-500/30 transition-all border border-amber-500/30"
                >
                  Limpar Todos os Filtros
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

          {/* Studio & Coworking Section */}
          <StudioCoworkingSection homeConfig={homeConfig} />
        </main>
      )}

      {/* Footer */}
      <Footer homeConfig={homeConfig} onNavigateSection={handleNavigateSection} />

      {/* Cookie Banner */}
      <CookieBanner />

      {/* Floating Elements */}
      <WhatsAppFloat homeConfig={homeConfig} />

      {/* Back to Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 z-40 p-3 rounded-full bg-[#121422] border border-[#c59b27]/40 text-amber-300 hover:text-white shadow-xl hover:scale-105 active:scale-95 transition-all"
          title="Voltar ao Topo"
        >
          <ArrowUp className="w-5 h-5" />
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
