export type ProductCategory = 'Lounge Shorts' | 'Panty Shorts' | 'Denim Shorts';

export interface ProductColor {
  name: string;
  hex: string;
  bgClass?: string;
  image?: string;
  videoUrl?: string;
}

export interface ProductMediaItem {
  src: string;
  label: 'Front' | 'Back' | string;
  rotateDeg?: 0 | 90 | -90 | 180;
}

export type StyleCollection =
  | 'All'
  | 'Denim'
  | 'Lounge'
  | 'Roxy Band'
  | 'Roxy Print'
  | 'Juicy Couture'
  | 'Nautica'
  | 'Cotton';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  styleTag?: Exclude<StyleCollection, 'All'>;
  price: number;
  originalPrice?: number;
  rating?: number;
  reviewCount?: number;
  description: string;
  fabric: string;
  features: string[];
  sizes: string[];
  colors: ProductColor[];
  images: string[];
  mediaItems?: ProductMediaItem[];
  imageRotations?: Record<string, 0 | 90 | -90 | 180>;
  videoUrl?: string;
  badge?: string;
  isBestSeller?: boolean;
  isNew?: boolean;
}

export interface OrderItem {
  product: Product;
  selectedSize: string;
  selectedColor: ProductColor;
  quantity: number;
  note?: string;
}

export interface PlacedOrder {
  id: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  deliveryMethod: 'express' | 'ekiti';
  deliveryFee: number;
  paymentMethod: 'transfer' | 'pod';
  promoCode?: string;
  discountAmount: number;
  subtotal: number;
  total: number;
  items: {
    name: string;
    colorName: string;
    size: string;
    quantity: number;
    price: number;
    image: string;
    rotateDeg?: 0 | 90 | -90 | 180;
  }[];
  statusStep: number; // 0: Confirmed, 1: Styled & Packed, 2: Out for Delivery, 3: Delivered
}

export interface CustomerReview {
  id: string;
  caption: string;
  image: string;
  videoUrl?: string;
  categoryTag?: string;
  quote?: string;
  isVideo?: boolean;
}
