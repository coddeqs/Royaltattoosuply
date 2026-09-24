import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  X, 
  Instagram, 
  Phone, 
  Mail,
  MapPin, 
  Menu, 
  ChevronRight,
  Settings,
  Sparkles
} from 'lucide-react';
import { ProductCategory, HomePageConfig } from '../types';
import { RoyalLogo } from './RoyalLogo';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  selectedCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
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
  onOpenAdmin,
  homeConfig,
  onNavigateSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const mainNavItems = [
    { label: 'Início', action: () => onNavigateSection('top') },
    { label: 'Tatuagens', action: () => onNavigateSection('tatuagens-section') },
    { label: 'Piercings', action: () => onNavigateSection('piercings-section') },
    { label: 'Cursos', action: () => onNavigateSection('cursos-section') },
    { label: 'Supply (Loja)', action: () => onNavigateSection('catalogo') },
    { label: 'Coworking & Bancadas', action: () => onNavigateSection('studio-coworking') },
  ];

  const categories: { id: ProductCategory; label: string }[] = [
    { id: 'todos', label: 'Todos os Produtos' },
    { id: 'tintas', label: 'Tintas & Pigmentos' },
    { id: 'cartuchos', label: 'Cartuchos Cirúrgicos' },
    { id: 'biosseguranca', label: 'Biossegurança & EPIs' },
    { id: 'cuidados', label: 'Cuidados & Transfers' },
    { id: 'acessorios', label: 'Acessórios & Treino' },
    { id: 'coworking', label: 'Bancadas Liberty Mall' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#08090d]/95 backdrop-blur-md border-b border-[#c59b27]/20 shadow-2xl transition-all">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-[#10121a] via-[#1a1710] to-[#10121a] border-b border-[#c59b27]/15 py-1.5 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-zinc-300">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-medium text-amber-200/90">{homeConfig.announcementText}</span>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-xs text-zinc-400">
            <a 
              href={`https://wa.me/${homeConfig.whatsappNumber}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-amber-300 transition-colors font-mono"
            >
              <Phone className="w-3.5 h-3.5 text-[#c59b27]" />
              <span>{homeConfig.whatsappDisplay}</span>
            </a>
            <div className="h-3 w-px bg-zinc-700" />
            <a 
              href="mailto:tattooesupply@gmail.com" 
              className="flex items-center gap-1.5 hover:text-amber-300 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#c59b27]" />
              <span>tattooesupply@gmail.com</span>
            </a>
            <div className="h-3 w-px bg-zinc-700" />
            <a 
              href={homeConfig.instagramStudio} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-pink-400 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-pink-500" />
              <span>@royaltattoo.studio</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-amber-400"
          aria-label="Abrir menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Brand / Logo with the user's uploaded logo */}
        <div 
          onClick={() => onNavigateSection('top')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <RoyalLogo size="md" />

          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-['Cinzel'] text-xl sm:text-2xl font-black tracking-wider text-white group-hover:text-amber-300 transition-colors">
                ROYAL
              </span>
              <span className="font-['Cinzel'] text-xs sm:text-sm font-bold tracking-widest text-[#c59b27] uppercase">
                ARTE E JOIAS
              </span>
            </div>
            <span className="text-[10px] tracking-widest uppercase text-zinc-400 font-mono flex items-center gap-1">
              <MapPin className="w-2.5 h-2.5 text-[#c59b27]" />
              Shopping Liberty Mall • Asa Norte
            </span>
          </div>
        </div>

        {/* Main Nav Links (From Wix: Início, Tatuagens, Piercings, Cursos, Supply) */}
        <nav className="hidden xl:flex items-center gap-5 text-xs uppercase tracking-wider font-semibold text-zinc-300">
          {mainNavItems.map((item, idx) => (
            <button
              key={idx}
              onClick={item.action}
              className="hover:text-amber-300 transition-colors relative py-1"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex flex-1 max-w-xs mx-2 relative">
          <div className={`w-full flex items-center bg-[#10121a] border rounded-full px-3.5 py-1.5 transition-all ${
            isSearchFocused ? 'border-[#c59b27] ring-1 ring-[#c59b27]/30 bg-[#141622]' : 'border-zinc-800 hover:border-zinc-700'
          }`}>
            <Search className="w-3.5 h-3.5 text-zinc-400 mr-2 flex-shrink-0" />
            <input
              type="text"
              placeholder="Buscar produtos, tintas..."
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                onNavigateSection('catalogo');
              }}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              className="w-full bg-transparent text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none"
            />
            {searchQuery && (
              <button 
                onClick={() => onSearchChange('')}
                className="text-zinc-400 hover:text-zinc-200 p-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Admin Gear Button */}
          <button
            onClick={onOpenAdmin}
            className="p-2.5 rounded-full bg-zinc-900/80 border border-zinc-800 text-zinc-400 hover:text-amber-300 hover:border-amber-500/40 transition-all text-xs flex items-center gap-1.5"
            title="Painel Administrativo"
          >
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline font-mono">Gerenciar</span>
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 bg-gradient-to-r from-[#c59b27] to-[#dfb842] hover:from-[#d4af37] hover:to-[#f0c955] text-black font-semibold px-4 py-2 rounded-full shadow-lg shadow-amber-500/20 active:scale-95 transition-all duration-200"
          >
            <ShoppingBag className="w-4 h-4 text-black" />
            <span className="text-xs uppercase tracking-wider font-bold hidden sm:inline">Sacola</span>
            {cartCount > 0 ? (
              <span className="bg-black text-amber-300 text-xs font-black rounded-full h-5 min-w-[20px] px-1 flex items-center justify-center border border-amber-400/40">
                {cartCount}
              </span>
            ) : (
              <span className="text-xs font-bold text-black/70">0</span>
            )}
          </button>
        </div>
      </div>

      {/* Category Pills Navigation (Supply) */}
      <div className="border-t border-zinc-800/60 bg-[#0b0d14]/90 px-4 py-2 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto flex items-center gap-2 min-w-max">
          <span className="text-[10px] uppercase font-mono tracking-widest text-[#c59b27] font-bold mr-1 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#c59b27]" />
            Supply:
          </span>
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  onSelectCategory(cat.id);
                  onNavigateSection('catalogo');
                  if (mobileMenuOpen) setMobileMenuOpen(false);
                }}
                className={`text-xs px-3.5 py-1.5 rounded-full font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[#c59b27] to-[#aa8012] text-black font-bold shadow-md shadow-amber-500/10'
                    : 'bg-zinc-900/80 text-zinc-300 hover:text-amber-200 hover:bg-zinc-800 border border-zinc-800/80'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0d0f17] border-b border-zinc-800 px-4 py-5 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 px-2 py-1">
              Navegação
            </div>
            {mainNavItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  item.action();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-zinc-200 hover:bg-zinc-800/60 transition-colors"
              >
                <span>{item.label}</span>
                <ChevronRight className="w-4 h-4 text-zinc-600" />
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-zinc-800/80 text-xs text-zinc-400 space-y-2">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#c59b27]" />
              <span>Shopping Liberty Mall, Asa Norte, Brasília - DF</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#c59b27]" />
              <span>(61) 99664-9937</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#c59b27]" />
              <span>tattooesupply@gmail.com</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
