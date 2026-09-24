import { MediaAsset } from '../types';

const MEDIA_STORAGE_KEY = 'royal_media_assets_v1';

const INITIAL_MEDIA: MediaAsset[] = [
  {
    id: 'med-1',
    name: 'Logo Oficial Royal Gold (Fundo Escuro)',
    category: 'banners',
    url: '/royal_logo.png',
    size: '180 KB',
    createdAt: '2026-09-24T10:00:00.000Z'
  },
  {
    id: 'med-2',
    name: 'Hero Tattoo Ambientação (Wix Realism)',
    category: 'banners',
    url: '/hero_tattoo_bg.jpg',
    size: '1.2 MB',
    createdAt: '2026-09-24T10:00:00.000Z'
  },
  {
    id: 'med-3',
    name: 'Showcase Tatuagem Realista 01',
    category: 'tattoos',
    url: '/showcase/tatuagem-arte-1.jpg',
    size: '420 KB',
    createdAt: '2026-09-24T10:00:00.000Z'
  },
  {
    id: 'med-4',
    name: 'Showcase Piercing & Joalheria em Titânio',
    category: 'piercings',
    url: '/showcase/piercing-joias-1.jpg',
    size: '390 KB',
    createdAt: '2026-09-24T10:00:00.000Z'
  },
  {
    id: 'med-5',
    name: 'Cursos & Formação Profissional',
    category: 'studio',
    url: '/showcase/cursos-aprenda.jpg',
    size: '450 KB',
    createdAt: '2026-09-24T10:00:00.000Z'
  },
  {
    id: 'med-6',
    name: 'Bancadas & Espaço Coworking Liberty Mall',
    category: 'studio',
    url: '/products/bancada-royal-studio.png',
    size: '620 KB',
    createdAt: '2026-09-24T10:00:00.000Z'
  },
  {
    id: 'med-7',
    name: 'Dynamic Triple Black 240ml Embalagem',
    category: 'products',
    url: '/products/dynamic-triple-black.png',
    size: '210 KB',
    createdAt: '2026-09-24T10:00:00.000Z'
  },
  {
    id: 'med-8',
    name: 'Cartucho Cheyenne Safety Liner Caixa',
    category: 'products',
    url: '/products/cartucho-cheyenne-safety.png',
    size: '190 KB',
    createdAt: '2026-09-24T10:00:00.000Z'
  }
];

class MediaService {
  private media: MediaAsset[] = [];
  private listeners: ((media: MediaAsset[]) => void)[] = [];

  constructor() {
    this.load();
  }

  private load() {
    try {
      const raw = localStorage.getItem(MEDIA_STORAGE_KEY);
      if (raw) {
        this.media = JSON.parse(raw);
      } else {
        this.media = INITIAL_MEDIA;
        this.save();
      }
    } catch {
      this.media = INITIAL_MEDIA;
    }
  }

  private save() {
    try {
      localStorage.setItem(MEDIA_STORAGE_KEY, JSON.stringify(this.media));
    } catch (e) {
      console.error(e);
    }
    this.notify();
  }

  public getAll(): MediaAsset[] {
    return [...this.media];
  }

  public getByCategory(category: MediaAsset['category']): MediaAsset[] {
    return this.media.filter(m => m.category === category);
  }

  public add(item: Omit<MediaAsset, 'id' | 'createdAt'>): MediaAsset {
    const newItem: MediaAsset = {
      ...item,
      id: 'med-' + Date.now(),
      createdAt: new Date().toISOString()
    };
    this.media.unshift(newItem);
    this.save();
    return newItem;
  }

  public delete(id: string): boolean {
    const initialLen = this.media.length;
    this.media = this.media.filter(m => m.id !== id);
    if (this.media.length !== initialLen) {
      this.save();
      return true;
    }
    return false;
  }

  public subscribe(callback: (media: MediaAsset[]) => void): () => void {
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

export const mediaService = new MediaService();
