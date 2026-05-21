export interface ICartItem {
  productId: {
    _id: string;
    name: string;
    price: number;
    images: string[];
    category?: any;
  };
  quantity: number;
  price: number;
  _id: string;
  itemTotal?: number;
}

export interface ICart {
  _id: string;
  userId?: string; 
  cartId?: string; 
  cartItems: ICartItem[];
  totalPrice: number; 
  createdAt?: Date;
  updatedAt?: Date;
}
