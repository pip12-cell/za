export type Language = 'ar' | 'en';

export interface Product {
  id: string;
  name: string;
  nameEn?: string;
  category: string;
  categoryEn?: string;
  price: number;
  originalPrice?: number;
  image: string;
  gallery?: string[];
  shortDescription: string;
  shortDescriptionEn?: string;
  description: string;
  descriptionEn?: string;
  benefits: string[];
  benefitsEn?: string[];
  ingredients: string[];
  ingredientsEn?: string[];
  howToUse: string;
  howToUseEn?: string;
  volume: string;
  volumeEn?: string;
  skinType: string[];
  skinTypeEn?: string[];
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  isFeatured: boolean;
  isBestSeller?: boolean;
  isNew?: boolean;
  badge?: string;
  badgeEn?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  notes?: string;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: 'instapay' | 'vodafone_cash' | 'bank_transfer';
  paymentRef?: string;
  couponCode?: string;
  language?: Language;
}

export interface StoreSettings {
  storeName: string;
  tagline: string;
  taglineEn?: string;
  whatsappNumber: string;
  vodafoneCashNumber?: string;
  instapayHandle?: string;
  currency: string;
  currencyEn?: string;
  freeShippingThreshold: number;
  shippingCost: number;
  bannerText: string;
  bannerTextEn?: string;
  bannerActive: boolean;
  logoUrl?: string;
  heroBannerImage?: string;
  aboutBannerImage?: string;
  aboutStory: string;
  aboutStoryEn?: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  addressEn?: string;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
}

export interface Review {
  id: string;
  name: string;
  city: string;
  cityEn?: string;
  rating: number;
  date: string;
  dateEn?: string;
  comment: string;
  commentEn?: string;
  productName?: string;
  productNameEn?: string;
  verified: boolean;
}
