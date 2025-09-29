export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  unit: 'kg' | 'g' | 'l' | 'ml' | 'piece';
  pricePerUnit: number;
}

export interface ProductIngredient {
  inventoryId: string;
  quantity: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  description: string;
  category: string;
  ingredients: ProductIngredient[];
}

export enum OrderStatus {
  Pending = 'قيد التحضير',
  Ready = 'جاهز',
  Delivered = 'تم التسليم',
}

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number; // Price at the time of order
  cost: number; // Cost of goods sold at the time of order
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export type Page = 'analytics' | 'products' | 'orders' | 'inventory' | 'pos';