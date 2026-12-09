export type ProductCategory =
  | 'Braided Rope'
  | 'Handwoven Wicker'
  | 'Garden Parasols'
  | 'Cast Aluminium';

export type BlueprintKind =
  | 'wicker-swing'
  | 'centre-parasol'
  | 'rope-bar-set'
  | 'cast-bistro'
  | 'wicker-dining'
  | 'occasional-chair';

export interface SwatchOption {
  id: string;
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  subtitle: string;
  priceInr: number;
  compareAtInr?: number;
  dimensions: string;
  seatingCapacity: string;
  leadTime: string;
  warranty: string;
  featured: boolean;
  image?: string;
  blueprintKind?: BlueprintKind;
  frameSwatches: SwatchOption[];
  fabricSwatches: SwatchOption[];
  highlights: string[];
  description: string;
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  category: ProductCategory;
  priceInr: number;
  image?: string;
  blueprintKind?: BlueprintKind;
  frameFinish: string;
  fabricTone: string;
  quantity: number;
}

export interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  phone: string;
  city: string;
  pincode: string;
  address: string;
  paymentMethod: string;
  gstin?: string;
  items: CartItem[];
  subtotalInr: number;
  discountInr: number;
  gstInr: number;
  totalInr: number;
  depositPaidInr?: number;
  balanceDueInr?: number;
  emiPlanMonths?: 3 | 6 | 12;
  status?: string;
  createdAt: string;
}

export interface CustomerRequestRecord {
  id: string;
  type: 'callback' | 'swatch' | 'studio-visit' | 'trade-quote' | 'space-inquiry';
  title: string;
  summary: string;
  contactPhone: string;
  createdAt: string;
}

export interface ClientReview {
  id: string;
  author: string;
  role: string;
  location: string;
  projectType: string;
  quote: string;
  purchasedSet: string;
}
