import React, { useState } from 'react';
import { 
  X, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  RotateCcw, 
  Package, 
  Settings, 
  Check, 
  Sparkles,
  Search,
  DollarSign
} from 'lucide-react';
import { ProductItem, HomePageConfig, ProductCategory } from '../types';
import { productsService } from '../services/productsService';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: ProductItem[];
  homeConfig: HomePageConfig;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  products,
  homeConfig,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'products' | 'config' | 'newProduct'>('products');
  const [filterSearch, setFilterSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // New/Edit Product Form
  const [formName, setFormName] = useState('');
  const [formBrand, setFormBrand] = useState('Dynamic Ink');
  const [formCategory, setFormCategory] = useState<ProductCategory>('tintas');
  const [formPrice, setFormPrice] = useState<number>(0);
  const [formOriginalPrice, setFormOriginalPrice] = useState<number | undefined>(undefined);
  const [formStock, setFormStock] = useState<number>(10);
  const [formImage, setFormImage] = useState('/products/dynamic-triple-black.png');
  const [formDescription, setFormDescription] = useState('');
  const [formBadge, setFormBadge] = useState('');

  // Config Form
  const [announcement, setAnnouncement] = useState(homeConfig.announcementText);
  const [heroTitle, setHeroTitle] = useState(homeConfig.heroTitle);
  const [heroSubtitle, setHeroSubtitle] = useState(homeConfig.heroSubtitle);
  const [whatsapp, setWhatsapp] = useState(homeConfig.whatsappNumber);
  const [whatsappDisplay, setWhatsappDisplay] = useState(homeConfig.whatsappDisplay);

  const startEditProduct = (prod: ProductItem) => {
    setEditingProduct(prod);
    setFormName(prod.name);
    setFormBrand(prod.brand);
    setFormCategory(prod.category);
    setFormPrice(prod.price);
    setFormOriginalPrice(prod.originalPrice);
    setFormStock(prod.stockQuantity);
    setFormImage(prod.image);
    setFormDescription(prod.description);
    setFormBadge(prod.badge || '');
    setActiveTab('newProduct');
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const productToSave: ProductItem = {
      id: editingProduct ? editingProduct.id : 'prod-' + Date.now(),
      name: formName,
      brand: formBrand,
      category: formCategory,
      price: Number(formPrice),
      originalPrice: formOriginalPrice ? Number(formOriginalPrice) : undefined,
      stockQuantity: Number(formStock),
      inStock: Number(formStock) > 0,
      image: formImage,
      description: formDescription,
      badge: formBadge || undefined,
      specs: editingProduct ? editingProduct.specs : { anvisa: 'Regulamentado' },
      isBestSeller: editingProduct?.isBestSeller,
      isFeatured: editingProduct?.isFeatured,
    };

    productsService.saveProduct(productToSave);
    setEditingProduct(null);
    setActiveTab('products');
    triggerFeedback();
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Deseja realmente remover este produto do catálogo?')) {
      productsService.deleteProduct(id);
      triggerFeedback();
    }
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    productsService.saveHomePageConfig({
      ...homeConfig,
      announcementText: announcement,
      heroTitle: heroTitle,
      heroSubtitle: heroSubtitle,
      whatsappNumber: whatsapp,
      whatsappDisplay: whatsappDisplay,
    });
    triggerFeedback();
  };

  const handleResetDefaults = () => {
    if (confirm('Tem certeza que deseja restaurar o catálogo e as configurações para o padrão original da loja?')) {
      productsService.resetToDefault();
      triggerFeedback();
    }
  };

  const triggerFeedback = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(filterSearch.toLowerCase()) ||
      p.brand.toLowerCase().includes(filterSearch.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-5xl bg-[#0f111a] border border-[#c59b27]/30 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-zinc-800/80 bg-[#121422] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white font-['Cinzel'] tracking-wide">
                Painel Administrativo • Royal Tattoo Supply
              </h2>
              <p className="text-xs text-zinc-400">
                Gerencie catálogo, preços, estoque e avisos da loja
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

        {/* Tab Switcher */}
        <div className="flex items-center justify-between border-b border-zinc-800/80 bg-[#0a0c13] px-5 py-2.5">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setEditingProduct(null);
                setActiveTab('products');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'products'
                  ? 'bg-[#c59b27] text-black shadow-md'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              Catálogo ({products.length} itens)
            </button>

            <button
              onClick={() => {
                setEditingProduct(null);
                setFormName('');
                setFormPrice(0);
                setFormOriginalPrice(undefined);
                setFormStock(10);
                setFormDescription('');
                setFormBadge('');
                setActiveTab('newProduct');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeTab === 'newProduct'
                  ? 'bg-[#c59b27] text-black shadow-md'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{editingProduct ? 'Editar Produto' : 'Novo Produto'}</span>
            </button>

            <button
              onClick={() => setActiveTab('config')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'config'
                  ? 'bg-[#c59b27] text-black shadow-md'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
            >
              Avisos & WhatsApp
            </button>
          </div>

          {saveSuccess && (
            <div className="text-xs font-semibold text-emerald-400 flex items-center gap-1 bg-emerald-950/40 px-3 py-1.5 rounded-lg border border-emerald-500/30">
              <Check className="w-3.5 h-3.5" />
              <span>Alterações salvas!</span>
            </div>
          )}
        </div>

        {/* Tab 1: Products List */}
        {activeTab === 'products' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="relative w-full sm:max-w-xs">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filtrar por nome ou marca..."
                  value={filterSearch}
                  onChange={(e) => setFilterSearch(e.target.value)}
                  className="w-full bg-[#131520] border border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                onClick={handleResetDefaults}
                className="text-xs text-amber-300 hover:text-amber-200 flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/30 transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restaurar Padrões da Loja</span>
              </button>
            </div>

            <div className="border border-zinc-800 rounded-2xl overflow-hidden bg-[#11131c]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#141624] text-zinc-400 uppercase tracking-wider text-[10px] font-mono border-b border-zinc-800">
                  <tr>
                    <th className="p-3">Produto</th>
                    <th className="p-3">Marca / Categoria</th>
                    <th className="p-3">Preço</th>
                    <th className="p-3">Estoque</th>
                    <th className="p-3 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60 text-zinc-200">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-zinc-800/30 transition-colors">
                      <td className="p-3 flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-9 h-9 object-contain bg-[#0a0c12] rounded-lg p-1 border border-zinc-800"
                        />
                        <span className="font-semibold line-clamp-1 max-w-[200px] sm:max-w-xs">{p.name}</span>
                      </td>
                      <td className="p-3 text-zinc-400">
                        <div>{p.brand}</div>
                        <div className="text-[10px] font-mono uppercase text-zinc-500">{p.category}</div>
                      </td>
                      <td className="p-3 font-mono font-bold text-amber-200">
                        R$ {p.price.toFixed(2)}
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                          p.stockQuantity > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                        }`}>
                          {p.stockQuantity} un
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => startEditProduct(p)}
                            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white"
                            title="Editar"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-1.5 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-400 hover:text-red-200 border border-red-800/40"
                            title="Excluir"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: New/Edit Product Form */}
        {activeTab === 'newProduct' && (
          <form onSubmit={handleSaveProduct} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
              {editingProduct ? `Editando: ${editingProduct.name}` : 'Cadastrar Novo Produto'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="text-zinc-400 font-medium">Nome do Produto *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Tinta Dynamic Triple Black 240ml"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full bg-[#131520] border border-zinc-800 rounded-xl px-3 py-2 text-zinc-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-zinc-400 font-medium">Marca *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Dynamic Ink, Arkham, Reilly Tattoo..."
                  value={formBrand}
                  onChange={(e) => setFormBrand(e.target.value)}
                  className="w-full bg-[#131520] border border-zinc-800 rounded-xl px-3 py-2 text-zinc-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-zinc-400 font-medium">Categoria *</label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as ProductCategory)}
                  className="w-full bg-[#131520] border border-zinc-800 rounded-xl px-3 py-2 text-zinc-100 focus:outline-none focus:border-amber-400"
                >
                  <option value="tintas">Tintas & Pigmentos</option>
                  <option value="cartuchos">Cartuchos Cirúrgicos</option>
                  <option value="biosseguranca">Biossegurança & EPIs</option>
                  <option value="cuidados">Cuidados & Transfers</option>
                  <option value="acessorios">Acessórios & Treino</option>
                  <option value="coworking">Coworking & Bancadas</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-zinc-400 font-medium">Preço de Venda (R$) *</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formPrice}
                  onChange={(e) => setFormPrice(Number(e.target.value))}
                  className="w-full bg-[#131520] border border-zinc-800 rounded-xl px-3 py-2 text-zinc-100 focus:outline-none focus:border-amber-400 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-zinc-400 font-medium">Preço Original / De (opcional)</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="Ex: 489.00"
                  value={formOriginalPrice || ''}
                  onChange={(e) => setFormOriginalPrice(e.target.value ? Number(e.target.value) : undefined)}
                  className="w-full bg-[#131520] border border-zinc-800 rounded-xl px-3 py-2 text-zinc-100 focus:outline-none focus:border-amber-400 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-zinc-400 font-medium">Quantidade em Estoque</label>
                <input
                  type="number"
                  value={formStock}
                  onChange={(e) => setFormStock(Number(e.target.value))}
                  className="w-full bg-[#131520] border border-zinc-800 rounded-xl px-3 py-2 text-zinc-100 focus:outline-none focus:border-amber-400 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-zinc-400 font-medium">URL da Imagem</label>
                <input
                  type="text"
                  value={formImage}
                  onChange={(e) => setFormImage(e.target.value)}
                  className="w-full bg-[#131520] border border-zinc-800 rounded-xl px-3 py-2 text-zinc-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-zinc-400 font-medium">Badge / Etiqueta (ex: Mais Vendido)</label>
                <input
                  type="text"
                  placeholder="Ex: Destaque"
                  value={formBadge}
                  onChange={(e) => setFormBadge(e.target.value)}
                  className="w-full bg-[#131520] border border-zinc-800 rounded-xl px-3 py-2 text-zinc-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="text-zinc-400 font-medium">Descrição Detalhada</label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full bg-[#131520] border border-zinc-800 rounded-xl p-3 text-zinc-100 focus:outline-none focus:border-amber-400"
                  placeholder="Descreva as qualidades técnicas e diferenciais do produto..."
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800">
              <button
                type="button"
                onClick={() => setActiveTab('products')}
                className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-xl bg-gradient-to-r from-[#c59b27] to-[#d4af37] text-black font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-amber-500/10"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Salvar Produto</span>
              </button>
            </div>
          </form>
        )}

        {/* Tab 3: Configuration */}
        {activeTab === 'config' && (
          <form onSubmit={handleSaveConfig} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
              Configurações da Barra de Aviso & Contato
            </h3>

            <div className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-zinc-400 font-medium">Texto da Barra Superior de Avisos</label>
                <input
                  type="text"
                  value={announcement}
                  onChange={(e) => setAnnouncement(e.target.value)}
                  className="w-full bg-[#131520] border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-zinc-400 font-medium">Título Principal (Hero Banner)</label>
                <input
                  type="text"
                  value={heroTitle}
                  onChange={(e) => setHeroTitle(e.target.value)}
                  className="w-full bg-[#131520] border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-zinc-400 font-medium">Subtítulo (Hero Banner)</label>
                <textarea
                  rows={2}
                  value={heroSubtitle}
                  onChange={(e) => setHeroSubtitle(e.target.value)}
                  className="w-full bg-[#131520] border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-zinc-400 font-medium">Número WhatsApp (somente números)</label>
                  <input
                    type="text"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full bg-[#131520] border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-100 focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-400 font-medium">Número de Exibição</label>
                  <input
                    type="text"
                    value={whatsappDisplay}
                    onChange={(e) => setWhatsappDisplay(e.target.value)}
                    className="w-full bg-[#131520] border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-100 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-6 border-t border-zinc-800">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#c59b27] to-[#d4af37] text-black font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md shadow-amber-500/10"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Salvar Configurações</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
