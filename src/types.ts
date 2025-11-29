export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  prescription: boolean;
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}
