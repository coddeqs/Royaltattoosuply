import { ProductItem, HomePageConfig } from '../types';
import { INITIAL_PRODUCTS, INITIAL_HOME_CONFIG } from '../data/products';

const PRODUCTS_KEY = 'royal_supply_products';
const CONFIG_KEY = 'royal_supply_home_config';

type Listener<T> = (data: T) => void;

class ProductsService {
  private productsListeners: Listener<ProductItem[]>[] = [];
  private configListeners: Listener<HomePageConfig>[] = [];

  constructor() {
    if (typeof window !== 'undefined') {
      if (!localStorage.getItem(PRODUCTS_KEY)) {
        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(INITIAL_PRODUCTS));
      }
      if (!localStorage.getItem(CONFIG_KEY)) {
        localStorage.setItem(CONFIG_KEY, JSON.stringify(INITIAL_HOME_CONFIG));
      }
    }
  }

  getAll(): ProductItem[] {
    if (typeof window === 'undefined') return INITIAL_PRODUCTS;
    try {
      const data = localStorage.getItem(PRODUCTS_KEY);
      return data ? JSON.parse(data) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  }

  getById(id: string): ProductItem | undefined {
    return this.getAll().find((p) => p.id === id);
  }

  saveProduct(product: ProductItem): void {
    const list = this.getAll();
    const idx = list.findIndex((p) => p.id === product.id);
    if (idx >= 0) {
      list[idx] = product;
    } else {
      list.unshift(product);
    }
    this.saveAll(list);
  }

  deleteProduct(id: string): void {
    const list = this.getAll().filter((p) => p.id !== id);
    this.saveAll(list);
  }

  private saveAll(list: ProductItem[]): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(list));
      this.productsListeners.forEach((fn) => fn(list));
    }
  }

  subscribe(listener: Listener<ProductItem[]>): () => void {
    this.productsListeners.push(listener);
    listener(this.getAll());
    return () => {
      this.productsListeners = this.productsListeners.filter((l) => l !== listener);
    };
  }

  getHomePageConfig(): HomePageConfig {
    if (typeof window === 'undefined') return INITIAL_HOME_CONFIG;
    try {
      const data = localStorage.getItem(CONFIG_KEY);
      return data ? JSON.parse(data) : INITIAL_HOME_CONFIG;
    } catch {
      return INITIAL_HOME_CONFIG;
    }
  }

  saveHomePageConfig(config: HomePageConfig): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
      this.configListeners.forEach((fn) => fn(config));
    }
  }

  subscribeHomePageConfig(listener: Listener<HomePageConfig>): () => void {
    this.configListeners.push(listener);
    listener(this.getHomePageConfig());
    return () => {
      this.configListeners = this.configListeners.filter((l) => l !== listener);
    };
  }

  add(product: ProductItem): void {
    this.saveProduct(product);
  }

  update(product: ProductItem): void {
    this.saveProduct(product);
  }

  delete(id: string): void {
    this.deleteProduct(id);
  }

  updateHomePageConfig(config: HomePageConfig): void {
    this.saveHomePageConfig(config);
  }

  setOnlineCheckoutEnabled(enabled: boolean): void {
    const conf = this.getHomePageConfig();
    conf.isOnlineCheckoutEnabled = enabled;
    this.saveHomePageConfig(conf);
  }

  toggleHeroFeatured(productId: string): void {
    const list = this.getAll();
    const updated = list.map(p => ({
      ...p,
      isFeatured: p.id === productId ? !p.isFeatured : p.isFeatured
    }));
    this.saveAll(updated);
  }

  resetToDefault(): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(INITIAL_PRODUCTS));
      localStorage.setItem(CONFIG_KEY, JSON.stringify(INITIAL_HOME_CONFIG));
      this.productsListeners.forEach((fn) => fn(INITIAL_PRODUCTS));
      this.configListeners.forEach((fn) => fn(INITIAL_HOME_CONFIG));
    }
  }
}

export const productsService = new ProductsService();

