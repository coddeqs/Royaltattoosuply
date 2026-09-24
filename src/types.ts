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
