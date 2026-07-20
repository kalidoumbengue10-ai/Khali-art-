export type PaymentMethod = 'wave' | 'orange-money' | 'card';
export type OrderStatus = 'nouvelle' | 'confirmée' | 'en-cours' | 'terminée' | 'annulée';

export interface Product {
  id: string;
  name: string;
  shortName: string;
  description: string;
  format: 'A4' | 'A3' | 'A2+';
  price: number;
  image: string;
  active: boolean;
  stock: number;
  badge: string;
}

export interface CartLine {
  product: Product;
  quantity: number;
}

export interface Customer {
  name: string;
  phone: string;
  email: string;
  location: string;
  note: string;
}

export interface Order {
  id: string;
  createdAt: string;
  customer: Customer;
  items: Array<{
    productId: string;
    name: string;
    format: string;
    price: number;
    quantity: number;
  }>;
  total: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
}

