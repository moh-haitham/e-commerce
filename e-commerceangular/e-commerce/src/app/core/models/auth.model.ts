export interface Ilogin {
  loginIdentifier: string;
  password: string;
}
export interface IloginRes {
  data: string;
  token: string;
}

export interface ItokenDecoder {
  id: string;
  role: string;
  mobile: string;
  name: string;
  iat: number;
  exp: number;
}
