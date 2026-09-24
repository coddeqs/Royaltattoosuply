import { Coupon } from '../types';

const COUPONS_STORAGE_KEY = 'royal_coupons_v1';

const INITIAL_COUPONS: Coupon[] = [
  {
    id: 'coup-1',
    code: 'ROYAL10',
    discountType: 'percentage',
    discountValue: 10,
    minOrderValue: 200,
    active: true,
    usageCount: 28,
    validUntil: '2026-12-31'
  },
  {
    id: 'coup-2',
    code: 'TATTOO5',
    discountType: 'percentage',
    discountValue: 5,
    minOrderValue: 100,
    active: true,
    usageCount: 52,
    validUntil: '2026-12-31'
  },
  {
    id: 'coup-3',
    code: 'LIBERTY50',
    discountType: 'fixed',
    discountValue: 50,
    minOrderValue: 400,
    active: true,
    usageCount: 14,
    validUntil: '2026-12-31'
  }
];

class CouponsService {
  private coupons: Coupon[] = [];
  private listeners: ((coupons: Coupon[]) => void)[] = [];

  constructor() {
    this.load();
  }

  private load() {
    try {
      const raw = localStorage.getItem(COUPONS_STORAGE_KEY);
      if (raw) {
        this.coupons = JSON.parse(raw);
      } else {
        this.coupons = INITIAL_COUPONS;
        this.save();
      }
    } catch {
      this.coupons = INITIAL_COUPONS;
    }
  }

  private save() {
    try {
      localStorage.setItem(COUPONS_STORAGE_KEY, JSON.stringify(this.coupons));
    } catch (e) {
      console.error(e);
    }
    this.notify();
  }

  public getAll(): Coupon[] {
    return [...this.coupons];
  }

  public validateCoupon(code: string, subtotal: number): { valid: boolean; coupon?: Coupon; discount: number; error?: string } {
    const clean = code.trim().toUpperCase();
    const found = this.coupons.find(c => c.code.toUpperCase() === clean && c.active);

    if (!found) {
      return { valid: false, discount: 0, error: 'Cupom inválido ou expirado.' };
    }

    if (found.minOrderValue && subtotal < found.minOrderValue) {
      return { 
        valid: false, 
        discount: 0, 
        error: `Este cupom requer pedido mínimo de ${found.minOrderValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}.` 
      };
    }

    let discount = 0;
    if (found.discountType === 'percentage') {
      discount = (subtotal * found.discountValue) / 100;
    } else {
      discount = Math.min(found.discountValue, subtotal);
    }

    return { valid: true, coupon: found, discount };
  }

  public add(coupon: Omit<Coupon, 'id' | 'usageCount'>): Coupon {
    const newCoupon: Coupon = {
      ...coupon,
      id: 'coup-' + Date.now(),
      code: coupon.code.trim().toUpperCase(),
      usageCount: 0
    };
    this.coupons.push(newCoupon);
    this.save();
    return newCoupon;
  }

  public toggleActive(id: string): boolean {
    const coup = this.coupons.find(c => c.id === id);
    if (!coup) return false;
    coup.active = !coup.active;
    this.save();
    return true;
  }

  public delete(id: string): boolean {
    const initialLen = this.coupons.length;
    this.coupons = this.coupons.filter(c => c.id !== id);
    if (this.coupons.length !== initialLen) {
      this.save();
      return true;
    }
    return false;
  }

  public subscribe(callback: (coupons: Coupon[]) => void): () => void {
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

export const couponsService = new CouponsService();
