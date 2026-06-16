export interface PriceTier {
  minQty: number;
  maxQty: number | 'unlimited';
  pricePerUnit: number;
}

export interface ColorOption {
  name: string;
  hex: string;
}

export interface CustomizationOption {
  type: string; // e.g., "Screen Printing", "Sublimation", "Embroidery"
  details: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  longDescription: string;
  moq: number;
  priceTiers: PriceTier[];
  images: string[];
  colors: ColorOption[];
  sizes: string[];
  fabricBlend: string;
  weightGsm: number;
  features: string[];
  isPopular?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export interface InquiryForm {
  name: string;
  email: string;
  phone: string;
  companyName: string;
  productName: string;
  productId?: string;
  targetQuantity: number;
  customizationDetails: string;
  message: string;
}
