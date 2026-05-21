export interface IUserAddress {
  _id?: string;
  label: 'home' | 'work' | 'other';
  addressText: string;
  isDefault: boolean;
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
  mobile: string;
  gender?: 'male' | 'female';
  role: 'user' | 'admin';
  address?: IUserAddress[];
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface IUserRes {
  message: string;
  data: IUser;
}

export interface IUserAddressRes {
  message: string;
  data: IUserAddress[];
}
