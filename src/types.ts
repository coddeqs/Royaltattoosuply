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

export interface HomePageConfig {
  announcementText: string;
  heroTitle: string;
  heroSubtitle: string;
  heroBadge: string;
  heroButtonText: string;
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
  notes?: string;
}

