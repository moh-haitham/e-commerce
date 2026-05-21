import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { environment } from '../../../environments/environment';
import { Ilogin, IloginRes, ItokenDecoder } from '../models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
    private apiURL = environment.apiURL + '/auth/';
  private tokenStorageKey = 'token';

  private userData = new BehaviorSubject<ItokenDecoder | null>(null);

  constructor(
    private _http: HttpClient,
    private _router: Router,
  ) {
    this.checkIflogedIn();
  }

  register(userData: any): Observable<any> {
    return this._http.post(this.apiURL + 'signup', userData).pipe(
      tap((res: any) => {
        if (res && res.token) {
          this.storeToken(res.token);
          const decoded = this.decodeToken(res.token);
          this.userData.next(decoded);
        }
      }),
    );
  }

  login(data: Ilogin): Observable<IloginRes> {

    return this._http.post<IloginRes>(this.apiURL + 'login', data).pipe(
      tap((res) => {
        this.storeToken(res.token);
        const decoded = this.decodeToken(res.token);
        this.userData.next(decoded);
        if (decoded.role === 'admin') {
          this._router.navigate(['/dashbord']);
        } else {
          this._router.navigate(['/home']);
        }
      }),
    );
  }

  logout(): void {
    this.clearToken();
    localStorage.removeItem('cartId');
    this.userData.next(null);
    this._router.navigate(['/login']);
  }
  private checkIflogedIn(): void {
    const token = this.getTokenLocalStorage();
    if (token) {
      try {
        const decode = this.decodeToken(token);
        const exp = decode.exp * 1000;

        if (Date.now() < exp) {
          this.userData.next(decode);
        } else {
          this.logout();
        }
      } catch (error) {
        this.logout();
      }
    } else {
      this.userData.next(null);
    }
  }
  getUserStatus(): Observable<ItokenDecoder | null> {
    return this.userData.asObservable();
  }

  getUserId(): string | null {
    const token = this.getTokenLocalStorage();
    return token ? this.decodeToken(token).id : null;
  }

  checkIflogedInAndReturnRole(): string | null {
    const token = this.getTokenLocalStorage();
    if (token) {
      const decode = this.decodeToken(token);
      return Date.now() < decode.exp * 1000 ? decode.role : null;
    }
    return null;
  }

  checkIflogedInAndReturntoken(): string | null {
    const token = this.getTokenLocalStorage();
    if (token) {
      const decode = this.decodeToken(token);
      return Date.now() < decode.exp * 1000 ? token : null;
    }
    return null;
  }

  isLoggedIn(): boolean {
    return !!this.checkIflogedInAndReturntoken();
  }
  private storeToken(token: string): void {
    localStorage.setItem(this.tokenStorageKey, token);
  }

  private getTokenLocalStorage(): string | null {
    return localStorage.getItem(this.tokenStorageKey);
  }

  private clearToken(): void {
    localStorage.removeItem(this.tokenStorageKey);
  }

  private decodeToken(token: string): ItokenDecoder {
    return jwtDecode<ItokenDecoder>(token);
  }
}
