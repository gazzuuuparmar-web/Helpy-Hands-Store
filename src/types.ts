export interface Product {
  id: string;
  title: string;
  price: string;
  numericPrice: number;
  category: string;
  rating: number;
  reviewCount: number;
  image: string;
  link: string;
  desc: string;
  features: string[];
  cons?: string[];
  buyLabel?: string;
  dateAdded: string;
  featured: boolean;
  isHot?: boolean;
}

export type CategoryName = 
  | "Electronics" 
  | "Mobile Accessories" 
  | "Home Essentials" 
  | "Beauty Products" 
  | "Kitchen Products" 
  | "Fashion" 
  | "Gadgets";

export interface Category {
  name: CategoryName;
  icon: string;
  description: string;
  color: string;
  count?: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface Message {
  role: "user" | "model" | "system";
  text: string;
  timestamp: string;
}
