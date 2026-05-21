export interface IOrderProduct {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  _id?: string;
}

export interface IOrder {
  _id: string;
  userId: string | any;
  products: IOrderProduct[];
  address: string;
  phoneNumber: string;
  totalprice: number;
  status:
    | 'pending'
    | 'preparing'
    | 'shipped'
    | 'refused'
    | 'received'
    | 'cancelled'
    | 'returned';
  orderedAt: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ICreateOrderReq {
  address: string;
  phoneNumber: string;
}
