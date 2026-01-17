
export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  promoPrice?: number;
  hasSizes: boolean;
  sizes: string[];
  hasColors: boolean;
  colors: string[];
  stock: Record<string, number>;
  images: string[];
  active: boolean;
}

export interface CartItem extends Product {
  selectedSize: string;
  selectedColor?: string;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  items: CartItem[];
  total: number;
  status: 'Pendente' | 'Pago' | 'Em separação' | 'Enviado' | 'Entregue' | 'Cancelado';
  paymentMethod: 'Cartão de Crédito' | 'Pix' | 'Boleto';
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  cpf: string;
  orders: string[]; // Order IDs
}

export interface Category {
  id: string;
  name: string;
  order: number;
}
