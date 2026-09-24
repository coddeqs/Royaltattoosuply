import React, { useState, useEffect, useRef } from 'react';
import { 
  ShoppingBag, 
  Search, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  User as UserIcon, 
  Shield, 
  LogOut,
  ChevronDown,
  Clock,
  Package
} from 'lucide-react';
import { ProductCategory, HomePageConfig, User } from '../types';
import { RoyalLogo } from './RoyalLogo';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  selectedCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  currentUser: User | null;
  onOpenAuth: () => void;
  onLogout: () => void;
  onOpenCustomerDashboard: () => void;
  onOpenAdmin: () => void;
  homeConfig: HomePageConfig;
  onNavigateSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  currentUser,
  onOpenAuth,
  onLogout,
  onOpenCustomerDashboard,
  onOpenAdmin,
  homeConfig,
  onNavigateSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [showFloatingHeader, setShowFloatingHeader] = useState(false);

  const lastScrollY = useRef(0);
  const isInputFocused = useRef(false);

  // IVRelojoaria scroll behavior:
  // - Top static header sits at the top.
  // - Scrolling DOWN past 100px: floating header is hidden (-translate-y-full)
  // - Scrolling UP anywhere: floating header slides down with logo, nav, search, account, cart!
  // - At the top (< 90px): floating header is hidden because normal header is visible.
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const prevScrollY = lastScrollY.current;
      const diff = currentScrollY - prevScrollY;

      if (currentScrollY < 90) {
        setShowFloatingHeader(false);
      } else {
        if (isInputFocused.current) {
          setShowFloatingHeader(true);
        } else if (diff > 6 && currentScrollY > 100) {
          setShowFloatingHeader(false);
        } else if (diff < -4) {
          setShowFloatingHeader(true);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mainNavItems = [
    { label: 'Início', action: () => onNavigateSection('top') },
    { label: 'Tatuagem', action: () => onNavigateSection('tatuagens-section') },
    { label: 'Piercing', action: () => onNavigateSection('piercings-section') },
    { label: 'Cursos', action: () => onNavigateSection('cursos-section') },
    { label: 'Supply (Loja)', action: () => onNavigateSection('catalogo') },
    { label: 'Coworking', action: () => onNavigateSection('studio-coworking') },
    { label: 'Nossa Loja', action: () => onNavigateSection('nossa-loja') },
  ];

  return (
    <div className="w-full relative z-40">
      {/* =========================================================
          1. CABEÇALHO FLUTUANTE DINÂMICO (IVRELOJOARIA STYLE)
          Aparece ao rolar para cima em QUALQUER LUGAR DO SITE.
          Oculta suavemente ao rolar para baixo.
          ========================================================= */}
      <div 
        className={`fixed top-0 left-0 right-0 z-50 bg-[#08090c]/95 backdrop-blur-md border-b border-white/10 shadow-2xl transition-all duration-300 ease-out ${
          showFloatingHeader 
            ? 'translate-y-0 opacity-100 pointer-events-auto' 
            : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#c59b27] to-transparent" />
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Logo compact */}
          <div 
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 cursor-pointer select-none group shrink-0"
          >
            <RoyalLogo size="sm" />
            <span className="font-['Cinzel'] text-lg font-normal tracking-[0.2em] text-white group-hover:text-[#c59b27] transition-colors">
              ROYAL
            </span>
          </div>

          {/* Quick Search */}
          <div className="flex-1 max-w-md hidden md:flex items-center relative">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3" />
            <input
              type="text"
              placeholder="Buscar tintas, agulhas, cartuchos..."
              value={searchQuery}
              onFocus={() => { isInputFocused.current = true; }}
              onBlur={() => { isInputFocused.current = false; }}
              onChange={(e) => {
                onSearchChange(e.target.value);
                onNavigateSection('catalogo');
              }}
              className="w-full bg-[#13141d] border border-white/10 rounded-full pl-9 pr-8 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#c59b27] transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 text-zinc-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Floating Actions: Account & Cart */}
          <div className="flex items-center gap-2.5 shrink-0">
            {currentUser ? (
              <div className="flex items-center gap-1.5">
                {currentUser.role === 'admin' ? (
                  <>
                    <button
                      onClick={onOpenAdmin}
                      title="Painel Administrativo"
                      className="h-8 px-2.5 rounded-full text-xs font-semibold flex items-center gap-1.5 border border-[#c59b27]/60 bg-[#1c1810] text-[#c59b27] hover:bg-[#282214] transition-all cursor-pointer"
                    >
                      <Shield className="w-3.5 h-3.5 text-[#c59b27]" />
                      <span>Admin</span>
                    </button>
                    <button
                      onClick={onOpenCustomerDashboard}
                      title="Painel de Pedidos"
                      className="h-8 px-2.5 rounded-full text-xs flex items-center gap-1.5 border border-white/10 bg-white/5 hover:bg-white/10 text-zinc-200 transition-all cursor-pointer"
                    >
                      <Package className="w-3.5 h-3.5 text-zinc-400" />
                      <span className="hidden sm:inline">{currentUser.name.split(' ')[0]}</span>
                    </button>
                  </>
                ) : (
                  <button
                    onClick={onOpenCustomerDashboard}
                    title="Minha Conta & Rastreio"
                    className="h-8 px-3 rounded-full text-xs flex items-center gap-1.5 border border-white/10 bg-white/5 hover:bg-white/10 text-zinc-200 transition-all cursor-pointer"
                  >
                    <UserIcon className="w-3.5 h-3.5 text-[#c59b27]" />
                    <span className="truncate max-w-[90px]">{currentUser.name.split(' ')[0]}</span>
                  </button>
                )}

                <button
                  onClick={onLogout}
                  title="Sair"
                  className="h-8 w-8 flex items-center justify-center rounded-full border border-white/10 text-zinc-400 hover:text-red-400 hover:border-red-400/30 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="h-8 px-3 rounded-full text-xs font-medium border border-white/15 hover:border-white/40 bg-white/5 text-zinc-200 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <UserIcon className="w-3.5 h-3.5 text-[#c59b27]" />
                <span>Entrar</span>
              </button>
            )}

            {/* Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="h-8 px-3.5 rounded-full bg-white hover:bg-zinc-200 text-black flex items-center gap-1.5 transition-all cursor-pointer font-medium"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#c59b27]" />
              <span className="text-xs font-mono font-bold">{cartCount}</span>
            </button>
          </div>

        </div>
      </div>

      {/* =========================================================
          2. CABEÇALHO COMPLETO ESTÁTICO (TOPO DA PÁGINA)
          ========================================================= */}
      {/* Top Utility Contact Bar */}
      <div className="w-full bg-[#050608] border-b border-white/10 py-2 px-4 sm:px-8 text-[11px] text-zinc-400 font-light">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-3 h-3 text-[#c59b27]" />
            <span className="truncate">Shopping Liberty Mall, Asa Norte, Brasília - DF</span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-[#c59b27]" />
              <span>Seg à Sex: 09h às 21h</span>
            </div>
            <span className="text-zinc-700">•</span>
            <a 
              href={`https://wa.me/${homeConfig.whatsappNumber}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              WhatsApp: <span className="text-zinc-200 font-mono">{homeConfig.whatsappDisplay}</span>
            </a>
            <span className="text-zinc-700">•</span>
            <a 
              href="mailto:tattooesupply@gmail.com" 
              className="hover:text-white transition-colors font-mono"
            >
              tattooesupply@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Main Brand & Nav Header */}
      <header className="w-full bg-[#08090c] border-b border-white/10">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#c59b27]/60 to-transparent" />
        
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-4">
          
          {/* Brand / Logo */}
          <div 
            onClick={() => onNavigateSection('top')}
            className="flex items-center gap-3 cursor-pointer group select-none shrink-0"
          >
            <RoyalLogo size="md" />
            <div className="flex flex-col text-left">
              <span className="font-['Cinzel'] text-xl sm:text-2xl font-normal tracking-[0.2em] text-white group-hover:text-[#c59b27] transition-colors leading-none">
                ROYAL
              </span>
              <span className="text-[9.5px] tracking-[0.35em] text-[#c59b27] uppercase font-light mt-1">
                Arte, Joias & Supply
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-[12px] uppercase tracking-[0.16em] font-medium text-zinc-300">
            {mainNavItems.map((item, idx) => (
              <button
                key={idx}
                onClick={item.action}
                className="hover:text-white hover:text-[#c59b27] transition-colors py-1 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Search Button / Input */}
            <div className="relative">
              {isSearchOpen ? (
                <div className="flex items-center bg-[#13141d] border border-white/20 rounded-full px-3 py-1.5 w-52 sm:w-64 animate-in fade-in duration-200">
                  <Search className="w-3.5 h-3.5 text-zinc-400 mr-2 flex-shrink-0" />
                  <input
                    type="text"
                    autoFocus
                    placeholder="Buscar tintas, agulhas..."
                    value={searchQuery}
                    onChange={(e) => {
                      onSearchChange(e.target.value);
                      onNavigateSection('catalogo');
                    }}
                    className="w-full bg-transparent text-xs text-white placeholder-zinc-500 focus:outline-none"
                  />
                  <button 
                    onClick={() => setIsSearchOpen(false)} 
                    className="text-zinc-400 hover:text-white ml-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Pesquisar catálogo"
                >
                  <Search className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Account / Login */}
            {currentUser ? (
              <div className="flex items-center gap-1.5">
                {currentUser.role === 'admin' ? (
                  <>
                    <button
                      onClick={onOpenAdmin}
                      title="Painel Administrativo"
                      className="h-8 px-2.5 sm:px-3 rounded-full text-xs font-semibold flex items-center gap-1.5 border border-[#c59b27] bg-[#1c1810] text-[#c59b27] hover:bg-[#282214] transition-all cursor-pointer"
                    >
                      <Shield className="w-3.5 h-3.5 text-[#c59b27]" />
                      <span>Admin</span>
                    </button>
                    <button
                      onClick={onOpenCustomerDashboard}
                      title="Minha Conta"
                      className="hidden sm:flex h-8 px-2.5 rounded-full text-xs items-center gap-1.5 border border-white/10 bg-white/5 hover:bg-white/10 text-zinc-200 transition-all cursor-pointer"
                    >
                      <UserIcon className="w-3.5 h-3.5 text-zinc-400" />
                      <span>{currentUser.name.split(' ')[0]}</span>
                    </button>
                  </>
                ) : (
                  <button
                    onClick={onOpenCustomerDashboard}
                    title="Minha Conta & Pedidos"
                    className="h-8 px-3 rounded-full text-xs flex items-center gap-1.5 border border-white/15 bg-white/5 hover:bg-white/10 text-zinc-200 transition-all cursor-pointer"
                  >
                    <UserIcon className="w-3.5 h-3.5 text-[#c59b27]" />
                    <span className="hidden sm:inline">{currentUser.name.split(' ')[0]}</span>
                  </button>
                )}

                <button
                  onClick={onLogout}
                  title="Sair da conta"
                  className="h-8 w-8 flex items-center justify-center rounded-full border border-white/10 text-zinc-400 hover:text-red-400 hover:border-red-400/30 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="h-8 px-3 sm:px-4 rounded-full text-xs font-medium border border-white/15 hover:border-white/40 bg-white/5 text-zinc-200 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <UserIcon className="w-3.5 h-3.5 text-[#c59b27]" />
                <span className="hidden xs:inline">Conta</span>
              </button>
            )}

            {/* Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="h-8 px-3.5 rounded-full bg-white hover:bg-zinc-200 text-black flex items-center gap-2 transition-all cursor-pointer shadow-sm"
              title="Sacola de Compras"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#c59b27]" />
              <span className="text-[11px] font-mono font-bold">({cartCount})</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-zinc-300 hover:text-white cursor-pointer ml-1"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0a0c10] border-t border-white/10 px-6 py-6 space-y-5 animate-in slide-in-from-top duration-200 shadow-2xl">
          <div className="space-y-1">
            {mainNavItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  item.action();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left py-2.5 text-xs uppercase tracking-[0.2em] text-zinc-200 hover:text-[#c59b27] border-b border-white/5 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* User info in mobile drawer */}
          <div className="pt-2 border-t border-white/10 space-y-3">
            {currentUser ? (
              <div className="space-y-2">
                <div className="text-xs text-zinc-300 flex items-center justify-between">
                  <span>Conectado como <strong className="text-white">{currentUser.name}</strong></span>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/10 text-[#c59b27]">
                    {currentUser.role}
                  </span>
                </div>
                <div className="flex gap-2">
                  {currentUser.role === 'admin' && (
                    <button
                      onClick={() => {
                        onOpenAdmin();
                        setMobileMenuOpen(false);
                      }}
                      className="flex-1 py-2 text-xs font-semibold bg-[#1c1810] border border-[#c59b27] text-[#c59b27] flex items-center justify-center gap-1.5"
                    >
                      <Shield className="w-3.5 h-3.5" />
                      <span>Painel Admin</span>
                    </button>
                  )}
                  <button
                    onClick={() => {
                      onOpenCustomerDashboard();
                      setMobileMenuOpen(false);
                    }}
                    className="flex-1 py-2 text-xs font-semibold bg-white/10 text-white flex items-center justify-center gap-1.5"
                  >
                    <Package className="w-3.5 h-3.5" />
                    <span>Meus Pedidos</span>
                  </button>
                  <button
                    onClick={() => {
                      onLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="p-2 bg-red-950/40 border border-red-500/30 text-red-400"
                    title="Sair"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => {
                  onOpenAuth();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 bg-white text-black font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2"
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>Entrar / Cadastrar</span>
              </button>
            )}
          </div>

          {/* Quick Contacts in Drawer */}
          <div className="pt-3 border-t border-white/10 text-[11px] text-zinc-400 space-y-1 font-light">
            <div className="text-zinc-300">Shopping Liberty Mall, Asa Norte, Brasília - DF</div>
            <div>WhatsApp: (61) 99664-9937 • tattooesupply@gmail.com</div>
          </div>
        </div>
      )}
    </div>
  );
};
