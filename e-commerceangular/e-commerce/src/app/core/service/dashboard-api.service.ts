import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DashboardApiService {
  private readonly baseUrl = environment.apiURL;

  constructor(private _http: HttpClient) {}
  getCategories(): Observable<any> {
    return this._http.get<any>(`${this.baseUrl}/category`);
  }

  addCategory(title: string): Observable<any> {
    return this._http.post<any>(`${this.baseUrl}/category`, { title });
  }

  deleteCategory(id: string): Observable<any> {
    return this._http.delete<any>(`${this.baseUrl}/category/${id}`);
  }
  getSubCategories(): Observable<any> {
    return this._http.get<any>(`${this.baseUrl}/subcategory`);
  }

  getSubCategoriesByCategory(categoryId: string): Observable<any> {
    return this._http.get<any>(`${this.baseUrl}/subcategory/category/${categoryId}`);
  }

  addSubCategory(title: string, categoryId: string): Observable<any> {
    return this._http.post<any>(`${this.baseUrl}/subcategory`, { title, categoryId });
  }

  deleteSubCategory(id: string): Observable<any> {
    return this._http.delete<any>(`${this.baseUrl}/subcategory/${id}`);
  }
  getProducts(): Observable<any> {
    return this._http.get<any>(`${this.baseUrl}/product`);
  }

  createProduct(formData: FormData): Observable<any> {
    return this._http.post<any>(`${this.baseUrl}/product`, formData);
  }

  updateProduct(id: string, formData: FormData): Observable<any> {
    return this._http.put<any>(`${this.baseUrl}/product/${id}`, formData);
  }

  deleteProduct(id: string): Observable<any> {
    return this._http.delete<any>(`${this.baseUrl}/product/${id}`);
  }
  getOrders(): Observable<any> {
    return this._http.get<any>(`${this.baseUrl}/order/admin/all`);
  }

  updateOrderStatus(orderId: string, status: string): Observable<any> {
    return this._http.patch<any>(`${this.baseUrl}/order/admin/status/${orderId}`, { status });
  }
  getUsers(): Observable<any> {
    return this._http.get<any>(`${this.baseUrl}/user`);
  }

  updateUserStatus(id: string, payload: { role?: string; isActive?: boolean }): Observable<any> {
    return this._http.put<any>(`${this.baseUrl}/user/${id}`, payload);
  }
  getSalesReport(startDate?: string, endDate?: string): Observable<any> {
    let params: any = {};
    if (startDate) params.startDate = startDate;
    if (endDate) params.endDate = endDate;
    return this._http.get<any>(`${this.baseUrl}/report/sales`, { params });
  }
}
