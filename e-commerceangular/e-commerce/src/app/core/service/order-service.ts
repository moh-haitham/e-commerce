import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private baseUrl = `${environment.apiURL}/order`;

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token') || '';
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    });
  }
  getMyOrders(): Observable<any> {
    return this.http.get(`${this.baseUrl}/myorders`, {
      headers: this.getHeaders(),
    });
  }

  createOrder(orderData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}`, orderData, {
      headers: this.getHeaders(),
    });
  }

  cancelOrder(orderId: string): Observable<any> {
    return this.http.patch(
      `${this.baseUrl}/cancel/${orderId}`,
      {},
      { headers: this.getHeaders() },
    );
  }
}
