import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { ToastService } from '../service/toast.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(
    private router: Router,
    private toastService: ToastService
  ) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = localStorage.getItem('token');
    let authReq = req;
    if (token) {
      authReq = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` },
      });
    }
    return next.handle(authReq).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'Server error occurred';
        if (error.error) {
          if (typeof error.error === 'string') {
            errorMessage = error.error;
          } else {
            const msg = error.error.message;
            const errDetail = error.error.error || error.error.err;
            if (msg && msg !== 'error' && msg !== 'fail') {
              errorMessage = msg;
            } else if (errDetail) {
              errorMessage = errDetail;
            } else if (msg) {
              errorMessage = msg;
            }
          }
        } else {
          errorMessage = error.message || 'Server error occurred';
        }
        this.toastService.error(errorMessage);

        if (error.status === 401 || error.status === 403) {
          const isAuthCall = req.url.includes('/auth/') || req.url.includes('/login') || req.url.includes('/register') || req.url.includes('/signup');
          if (!isAuthCall) {
            this.router.navigate(['/login']);
            localStorage.removeItem('token');
            localStorage.removeItem('user');
          }
        }
        return throwError(() => error);
      })
    );
  }
}
