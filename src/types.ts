export type ProductCategory = 
  | 'todos'
  | 'tintas'
  | 'cartuchos'
  | 'biosseguranca'
  | 'cuidados'
  | 'acessorios'
  | 'coworking';

export interface ProductSpecs {
  volume?: string;
  needleType?: string;
  unit?: string;
  anvisa?: string;
  material?: string;
  usage?: string;
  compatibility?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  description: string;
  specs: ProductSpecs;
  inStock: boolean;
  stockQuantity: number;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  badge?: string;
  createdAt?: string;
}

export interface CartItem {
  product: ProductItem;
  quantity: number;
}

export interface StoreCategory {
  id: ProductCategory;
  name: string;
  subtitle: string;
  icon: string;
}

export interface CategoryItem {
  id: string;
  slug: ProductCategory;
  name: string;
  description: string;
  icon: string;
  image?: string;
  order: number;
  active: boolean;
}

export interface BrandItem {
  id: string;
  name: string;
  country: string;
  logo?: string;
  description: string;
  featured: boolean;
  productsCount?: number;
  website?: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderValue?: number;
  active: boolean;
  usageCount: number;
  validUntil?: string;
}

export interface MediaAsset {
  id: string;
  name: string;
  category: 'products' | 'tattoos' | 'piercings' | 'studio' | 'banners';
  url: string;
  size?: string;
  createdAt: string;
}

export interface HomePageConfig {
  announcementText: string;
  announcementActive?: boolean;
  heroTitle: string;
  heroSubtitle: string;
  heroBadge: string;
  heroButtonText: string;
  heroFeaturedProductId?: string;
  heroCustomImage?: string;
  isOnlineCheckoutEnabled?: boolean;
  pixDiscountPercentage?: number;
  pixKey?: string;
  pixKeyType?: 'cnpj' | 'email' | 'phone' | 'random';
  pixReceiverName?: string;
  pixBankName?: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  storeAddress: string;
  businessHours: string;
  instagramSupply: string;
  instagramStudio: string;
}

export interface OrderCustomerInfo {
  fullName: string;
  phone: string;
  email: string;
  cpf?: string;
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  state: string;
  cep: string;
  deliveryMethod: 'pickup_liberty' | 'express_df' | 'correios_sedex';
  paymentMethod: 'pix' | 'credit_card' | 'whatsapp';
  notes?: string;
}

export type UserRole = 'admin' | 'customer';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  createdAt: string;
}

export type OrderStatus = 'pending' | 'paid' | 'preparing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  brand?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customer: OrderCustomerInfo;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  paymentMethod: 'pix' | 'credit_card' | 'whatsapp';
  deliveryMethod: 'pickup_liberty' | 'express_df' | 'correios_sedex';
  trackingCode?: string;
  nfeNumber?: string;
  nfeKey?: string;
  notes?: string;
}
