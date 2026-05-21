import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap, BehaviorSubject } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ICart } from '../models/cart.model';
import { AuthService } from './auth-service';

@Injectable({
  providedIn: 'root',
})
export class Cart {
  private readonly apiUrl = `${environment.apiURL}/cart`;
  private cartCountSubject = new BehaviorSubject<number>(0);
  cartCount$: Observable<number> = this.cartCountSubject.asObservable();

  constructor(
    private _http: HttpClient,
    private _authService: AuthService,
  ) { }
  updateCartCount(count: number): void {
    this.cartCountSubject.next(count);
  }
  private calculateAndEmitCount(cartItems: any[]): void {
    const items = cartItems || [];
    const totalCount = items.reduce(
      (acc: number, item: any) => acc + (item.quantity || 0),
      0,
    );

    this.updateCartCount(totalCount);
  }
  private getHeaders(): HttpHeaders {
    const token = this._authService.checkIflogedInAndReturntoken();
    const cartId = localStorage.getItem('cartId') || '';

    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    if (cartId) {
      headers = headers.set('x-cart-id', cartId);
    }

    return headers;
  }
  getLoggedUserCart(): Observable<{ status: string; data: ICart }> {
    return this._http
      .get<{ status: string; data: ICart }>(this.apiUrl, {
        headers: this.getHeaders(),
      })
      .pipe(
        tap((res) => {
          if (res?.data?.cartItems) {
            this.calculateAndEmitCount(res.data.cartItems);
          }
        }),
      );
  }
  addToCart(productId: string): Observable<any> {
    const payload = {
      productsInput: [{ productId: productId, quantity: 1 }],
    };

    return this._http
      .post(this.apiUrl, payload, {
        headers: this.getHeaders(),
      })
      .pipe(
        tap((res: any) => {
          if (res.data && res.data.cartId) {
            localStorage.setItem('cartId', res.data.cartId);
          }
          if (res?.data?.cartItems) {
            this.calculateAndEmitCount(res.data.cartItems);
          }
        }),
      );
  }
 removeItem(productId: string): Observable<any> {
    return this._http
      .delete(`${this.apiUrl}/${productId}`, {
        headers: this.getHeaders(),
      })
      .pipe(
        tap((res: any) => {
          if (res?.data?.cartItems) {
            this.calculateAndEmitCount(res.data.cartItems);
          }
        }),
      );
  }
  updateCartItemQuantity(productId: string, count: number): Observable<any> {
    return this._http
      .put(
        `${this.apiUrl}/${productId}`,
        { count }, 
        {
          headers: this.getHeaders(),
        },
      )
      .pipe(
        tap((res: any) => {
          if (res?.data?.cartItems) {
            this.calculateAndEmitCount(res.data.cartItems);
          }
        }),
      );
  }

  clearCart(): Observable<any> {
    return this._http
      .delete(this.apiUrl, {
        headers: this.getHeaders(),
      })
      .pipe(
        tap(() => {
          this.updateCartCount(0);
        }),
      );
  }
  mergeCart(): Observable<any> {
    return this._http
      .post(
        `${environment.apiURL}/cart/merge`,
        {}, 
        {
          headers: this.getHeaders(),
        },
      )
      .pipe(
        tap((res: any) => {
          if (res?.data?.cartItems) {
            this.calculateAndEmitCount(res.data.cartItems);
          }
        }),
      );
  }
}
