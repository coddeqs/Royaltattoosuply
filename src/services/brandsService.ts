import { BrandItem } from '../types';

const BRANDS_STORAGE_KEY = 'royal_brands_v1';

const INITIAL_BRANDS: BrandItem[] = [
  {
    id: 'b-1',
    name: 'Dynamic Ink',
    country: 'Estados Unidos',
    description: 'Referência mundial em pigmentos pretos de alta intensidade e dispersão homogênea.',
    featured: true,
    website: 'https://dynamiccolor.com'
  },
  {
    id: 'b-2',
    name: 'Cheyenne Professional',
    country: 'Alemanha',
    description: 'Pioneira e líder global em cartuchos com membrana de segurança e máquinas de precisão médica.',
    featured: true,
    website: 'https://cheyennetattoo.com'
  },
  {
    id: 'b-3',
    name: 'Electric Ink',
    country: 'Brasil',
    description: 'Maior fabricante nacional de pigmentos e dermocosméticos certificados pela Anvisa.',
    featured: true,
    website: 'https://electricink.com.br'
  },
  {
    id: 'b-4',
    name: 'Iron Works',
    country: 'Brasil',
    description: 'Pigmentos consagrados por mestres do realismo e linhas finas (fine line).',
    featured: true,
    website: 'https://ironworks.com.br'
  },
  {
    id: 'b-5',
    name: 'Reilly Tattoo Care',
    country: 'Brasil',
    description: 'Linha premium de vaselinas terapêuticas com extratos vegetais e hidratantes pós-tatuagem.',
    featured: true,
    website: 'https://reillytattoo.com.br'
  },
  {
    id: 'b-6',
    name: 'Electrum Supply',
    country: 'Estados Unidos',
    description: 'Primers de transferência de decalque de máxima durabilidade e precisão molecular.',
    featured: true,
    website: 'https://electrumsupply.com'
  },
  {
    id: 'b-7',
    name: 'WJX Tattoo',
    country: 'Coreia do Sul',
    description: 'Cartuchos descartáveis esterilizados com solda médica e fluxo constante.',
    featured: false,
    website: 'https://wjxtattoo.com'
  },
  {
    id: 'b-8',
    name: 'Tropical Derm',
    country: 'Brasil',
    description: 'Filmes protetores e bioadesivos cirúrgicos para cicatrização acelerada.',
    featured: true,
    website: 'https://tropicalderm.com.br'
  }
];

class BrandsService {
  private brands: BrandItem[] = [];
  private listeners: ((brands: BrandItem[]) => void)[] = [];

  constructor() {
    this.load();
  }

  private load() {
    try {
      const raw = localStorage.getItem(BRANDS_STORAGE_KEY);
      if (raw) {
        this.brands = JSON.parse(raw);
      } else {
        this.brands = INITIAL_BRANDS;
        this.save();
      }
    } catch {
      this.brands = INITIAL_BRANDS;
    }
  }

  private save() {
    try {
      localStorage.setItem(BRANDS_STORAGE_KEY, JSON.stringify(this.brands));
    } catch (e) {
      console.error(e);
    }
    this.notify();
  }

  public getAll(): BrandItem[] {
    return [...this.brands];
  }

  public getById(id: string): BrandItem | undefined {
    return this.brands.find(b => b.id === id);
  }

  public add(brand: Omit<BrandItem, 'id'>): BrandItem {
    const newBrand: BrandItem = {
      ...brand,
      id: 'brand-' + Date.now()
    };
    this.brands.push(newBrand);
    this.save();
    return newBrand;
  }

  public update(brand: BrandItem): boolean {
    const idx = this.brands.findIndex(b => b.id === brand.id);
    if (idx === -1) return false;
    this.brands[idx] = brand;
    this.save();
    return true;
  }

  public delete(id: string): boolean {
    const initialLen = this.brands.length;
    this.brands = this.brands.filter(b => b.id !== id);
    if (this.brands.length !== initialLen) {
      this.save();
      return true;
    }
    return false;
  }

  public toggleFeatured(id: string): boolean {
    const brand = this.brands.find(b => b.id === id);
    if (!brand) return false;
    brand.featured = !brand.featured;
    this.save();
    return true;
  }

  public subscribe(callback: (brands: BrandItem[]) => void): () => void {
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

export const brandsService = new BrandsService();
