export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  imageUrl: string;
}

export interface CartItem extends Product {
  quantity: number;
}
