import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { IUserRes, IUserAddressRes } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly apiURL = `${environment.apiURL}/user`;

  constructor(private _http: HttpClient) { }

  getMe(): Observable<IUserRes> {
    return this._http.get<IUserRes>(`${this.apiURL}/me`).pipe(
      catchError((err: any) => {
        console.error('User profile fetch error', err);
        return of({ message: err?.message || 'Error fetching profile', data: {} as any } as IUserRes);
      })
    );
  }

  updateMe(data: { name: string; mobile: string; gender: string }): Observable<IUserRes> {
    return this._http.put<IUserRes>(`${this.apiURL}/update`, data);
  }

  addAddress(data: { label: 'home' | 'work' | 'other'; addressText: string; isDefault: boolean }): Observable<IUserAddressRes> {
    return this._http.post<IUserAddressRes>(`${this.apiURL}/address`, data);
  }

  updateAddress(
    addressId: string,
    data: { label: 'home' | 'work' | 'other'; addressText: string; isDefault: boolean }
  ): Observable<IUserAddressRes> {
    return this._http.put<IUserAddressRes>(`${this.apiURL}/address/${addressId}`, data);
  }

  removeAddress(addressId: string): Observable<IUserAddressRes> {
    return this._http.delete<IUserAddressRes>(`${this.apiURL}/address/${addressId}`);
  }
}
