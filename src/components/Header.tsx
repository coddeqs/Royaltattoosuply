import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  Settings 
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
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const mainNavItems = [
    { label: 'Início', action: () => onNavigateSection('top') },
    { label: 'Tatuagem', action: () => onNavigateSection('tatuagens-section') },
    { label: 'Piercing', action: () => onNavigateSection('piercings-section') },
    { label: 'Cursos', action: () => onNavigateSection('cursos-section') },
    { label: 'Supply (Loja)', action: () => onNavigateSection('catalogo') },
    { label: 'Coworking', action: () => onNavigateSection('studio-coworking') },
    { label: 'Contato', action: () => onNavigateSection('nossa-loja') },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#08090c]/95 backdrop-blur-md border-b border-white/10 transition-all">
      {/* Top Utility Contact Bar */}
      <div className="border-b border-white/5 py-1.5 px-6 text-[11px] text-zinc-400 font-light">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-3 h-3 text-[#c59b27]" />
            <span>Shopping Liberty Mall, Asa Norte, Brasília - DF</span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <a 
              href={`https://wa.me/${homeConfig.whatsappNumber}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Tel: <span className="text-zinc-200">{homeConfig.whatsappDisplay}</span>
            </a>
            <span className="text-zinc-700">•</span>
            <a 
              href="mailto:tattooesupply@gmail.com" 
              className="hover:text-white transition-colors"
            >
              tattooesupply@gmail.com
            </a>
            <span className="text-zinc-700">•</span>
            <a 
              href={homeConfig.instagramStudio} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-[#c59b27] transition-colors"
            >
              @royaltattoo.studio
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        {/* Brand / Logo */}
        <div 
          onClick={() => onNavigateSection('top')}
          className="flex items-center gap-3.5 cursor-pointer group select-none"
        >
          <RoyalLogo size="md" />

          <div className="flex flex-col text-left">
            <span className="font-['Cinzel'] text-xl sm:text-2xl font-normal tracking-[0.2em] text-white group-hover:text-[#c59b27] transition-colors">
              ROYAL
            </span>
            <span className="text-[10px] tracking-[0.35em] text-[#c59b27] uppercase -mt-0.5 font-light">
              Arte e Joias
            </span>
          </div>
        </div>

        {/* Center Editorial Links */}
        <nav className="hidden lg:flex items-center gap-7 text-[12px] uppercase tracking-[0.18em] font-medium text-zinc-300">
          {mainNavItems.map((item, idx) => (
            <button
              key={idx}
              onClick={item.action}
              className="hover:text-white transition-colors py-1 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Minimal Search */}
          <div className="relative">
            {isSearchOpen ? (
              <div className="flex items-center bg-zinc-900 border border-white/20 rounded-full px-3 py-1.5 w-60 animate-in fade-in duration-200">
                <Search className="w-3.5 h-3.5 text-zinc-400 mr-2 flex-shrink-0" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Buscar tintas, cartuchos..."
                  value={searchQuery}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    onNavigateSection('catalogo');
                  }}
                  className="w-full bg-transparent text-xs text-white placeholder-zinc-500 focus:outline-none"
                />
                <button onClick={() => setIsSearchOpen(false)} className="text-zinc-400 hover:text-white ml-1">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                title="Buscar produtos"
              >
                <Search className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Admin Gear */}
          <button
            onClick={onOpenAdmin}
            className="p-2 text-zinc-400 hover:text-[#c59b27] transition-colors cursor-pointer"
            title="Painel Administrativo"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Minimalist Cart Trigger */}
          <button
            onClick={onOpenCart}
            className="flex items-center gap-2 text-zinc-200 hover:text-white py-1.5 px-3 rounded-full border border-white/15 hover:border-white/40 transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#c59b27]" />
            <span className="text-[11px] uppercase tracking-widest font-medium hidden sm:inline">Sacola</span>
            <span className="text-xs font-mono font-bold text-[#c59b27]">({cartCount})</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-zinc-400 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0c0d12] border-t border-white/10 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="space-y-2">
            {mainNavItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  item.action();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left py-2 text-sm uppercase tracking-widest text-zinc-200 hover:text-[#c59b27] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 text-xs text-zinc-400 space-y-1.5 font-light">
            <div>SCN Q 2 Bloco D, Shopping Liberty Mall, Royal Tattoo - Asa Norte</div>
            <div>Tel: (61) 99664-9937 • tattooesupply@gmail.com</div>
          </div>
        </div>
      )}
    </header>
  );
};
