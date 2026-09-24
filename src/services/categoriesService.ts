import { CategoryItem, ProductCategory } from '../types';

const CATEGORIES_STORAGE_KEY = 'royal_categories_v1';

const INITIAL_CATEGORIES: CategoryItem[] = [
  {
    id: 'cat-1',
    slug: 'tintas',
    name: 'Tintas & Pigmentos',
    description: 'Pigmentos certificados Anvisa para realismo, sombreamento, preto puro e linhas precisas.',
    icon: 'Droplet',
    order: 1,
    active: true
  },
  {
    id: 'cat-2',
    slug: 'cartuchos',
    name: 'Cartuchos Cirúrgicos',
    description: 'Agulhas com membrana de contenção estéril, calibres 0.25mm a 0.35mm.',
    icon: 'Zap',
    order: 2,
    active: true
  },
  {
    id: 'cat-3',
    slug: 'biosseguranca',
    name: 'Biossegurança & EPIs',
    description: 'Babadores descartáveis, fita coesiva, álcool 70%, luvas de nitrilo e barreira hospitalar.',
    icon: 'Shield',
    order: 3,
    active: true
  },
  {
    id: 'cat-4',
    slug: 'cuidados',
    name: 'Cuidados & Transfers',
    description: 'Vaselinas terapêuticas, primers de stencil, sabonetes pós-tatuagem e selantes.',
    icon: 'Sparkles',
    order: 4,
    active: true
  },
  {
    id: 'cat-5',
    slug: 'acessorios',
    name: 'Acessórios & Treino',
    description: 'Pele artificial em silicone, batoques de acrílico e suportes magnéticos.',
    icon: 'Tool',
    order: 5,
    active: true
  },
  {
    id: 'cat-6',
    slug: 'coworking',
    name: 'Bancadas & Espaço',
    description: 'Locação diária, semanal e mensal de bancadas inox no Shopping Liberty Mall.',
    icon: 'Building',
    order: 6,
    active: true
  }
];

class CategoriesService {
  private categories: CategoryItem[] = [];
  private listeners: ((categories: CategoryItem[]) => void)[] = [];

  constructor() {
    this.load();
  }

  private load() {
    try {
      const raw = localStorage.getItem(CATEGORIES_STORAGE_KEY);
      if (raw) {
        this.categories = JSON.parse(raw);
      } else {
        this.categories = INITIAL_CATEGORIES;
        this.save();
      }
    } catch {
      this.categories = INITIAL_CATEGORIES;
    }
  }

  private save() {
    try {
      localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(this.categories));
    } catch (e) {
      console.error(e);
    }
    this.notify();
  }

  public getAll(): CategoryItem[] {
    return [...this.categories].sort((a, b) => a.order - b.order);
  }

  public getBySlug(slug: ProductCategory): CategoryItem | undefined {
    return this.categories.find(c => c.slug === slug);
  }

  public add(category: Omit<CategoryItem, 'id'>): CategoryItem {
    const newCategory: CategoryItem = {
      ...category,
      id: 'cat-' + Date.now()
    };
    this.categories.push(newCategory);
    this.save();
    return newCategory;
  }

  public update(category: CategoryItem): boolean {
    const idx = this.categories.findIndex(c => c.id === category.id);
    if (idx === -1) return false;
    this.categories[idx] = category;
    this.save();
    return true;
  }

  public toggleActive(id: string): boolean {
    const cat = this.categories.find(c => c.id === id);
    if (!cat) return false;
    cat.active = !cat.active;
    this.save();
    return true;
  }

  public delete(id: string): boolean {
    const initialLen = this.categories.length;
    this.categories = this.categories.filter(c => c.id !== id);
    if (this.categories.length !== initialLen) {
      this.save();
      return true;
    }
    return false;
  }

  public subscribe(callback: (categories: CategoryItem[]) => void): () => void {
    this.listeners.push(callback);
    callback(this.getAll());
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  private notify() {
    const copy = this.getAll();
    this.listeners.forEach(cb => cb(copy));
  }
}

export const categoriesService = new CategoriesService();
