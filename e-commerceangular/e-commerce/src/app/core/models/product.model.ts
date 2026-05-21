export interface ICategoryPopulated {
  _id: string;
  title: string;
}

export interface Iproduct {
  _id: string;
  name: string;
  slug: string;
  description: string; 
  price: number;
  images: string[]; 
    stock: number;
  categoryId: ICategoryPopulated; 
  subcategoryId: ICategoryPopulated; 
  isActive: boolean;
  isDeleted: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface IproductsRes {
  message: string;
  data: Iproduct[];
}

export interface IproductRes {
  message: string;
  data: Iproduct;
}
export interface IHomeCollectionsRes {
  message: string;
  data: {
    newArrivals: Iproduct[]; 
    topFive: Iproduct[];     
  };
}
