export interface Product {
  id: string;
  name: string;
  nameBN: string;
  description: string;
  descriptionBN: string;
  price: number;
  image: string;
  category: string;
  categoryBN: string;
  rating: number;
  reviewsCount: number;
  stock: number;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  name: string;
  email: string;
  role: 'user' | 'admin';
  loggedIn: boolean;
}

export interface Order {
  id: string;
  date: string;
  items: {
    productName: string;
    productNameBN: string;
    price: number;
    quantity: number;
  }[];
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  paymentMethod: 'Stripe' | 'SSLCommerz' | 'Cash on Delivery';
  customerName: string;
  customerEmail: string;
}

export type ActiveTab = 'home' | 'catalog' | 'roadmap' | 'admin' | 'wishlist' | 'cart';
