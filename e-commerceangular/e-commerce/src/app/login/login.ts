import { Component } from '@angular/core';
import { AuthService } from '../core/service/auth-service';
import { Cart } from '../core/service/cart-service'; 
import { Router } from '@angular/router';import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Ilogin } from '../core/models/auth.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(
    private _authService: AuthService,
    private _cartService: Cart,
    private _router: Router,
  ) {}

  loginForm = new FormGroup({
    loginIdentifier: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required]),
  });

  onSubmit() {
    if (this.loginForm.valid) {
      const loginData = this.loginForm.value as Ilogin;

      this._authService.login(loginData).subscribe({
        next: (res) => {
          console.log('Login Success');
          const role = this._authService.checkIflogedInAndReturnRole();
          if (role === 'admin') {
            this._router.navigate(['/dashbord']);
          } else {
            this.handleMergeCart();
          }
        },
        error: (err) => {
          console.error('Login Failed:', err.error?.message || err.message);
        },
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

  handleMergeCart() {
    const guestCartId = localStorage.getItem('cartId');
    if (guestCartId) {
      this._cartService.mergeCart().subscribe({
        next: () => {
          localStorage.removeItem('cartId'); 
          this._router.navigate(['/']); 
        },
        error: () => {
          this._router.navigate(['/']);
        },
      });
    } else {
      this._router.navigate(['/']);
    }
  }
}
