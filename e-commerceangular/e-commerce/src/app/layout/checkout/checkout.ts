import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { OrderService } from '../../core/service/order-service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Cart } from '../../core/service/cart-service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css'],
})
export class CheckoutComponent implements OnInit {
  checkoutForm!: FormGroup;
  isLoading = false;
  errorMessage = '';
  cartCount = 0;



  constructor(
    private _fb: FormBuilder,
    private _orderService: OrderService,
    private _router: Router,
    private _cart: Cart,
  ) {}

  ngOnInit(): void {
    this.initForm();
    this._cart.mergeCart().subscribe();
    this._cart.cartCount$.subscribe(count => this.cartCount = count);
  }

  initForm(): void {
    this.checkoutForm = this._fb.group({
      address: ['', [Validators.required, Validators.minLength(10)]],
      phoneNumber: [
        '',
        [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)],
      ],
    });
  }
  onSubmit(): void {
    if (this.cartCount === 0) {
      this.errorMessage = 'Your cart is empty. Add items before placing an order.';
      return;
    }
    if (this.checkoutForm.valid) {
      this.isLoading = true;
      const orderData = {
        address: this.checkoutForm.value.address,
        phoneNumber: this.checkoutForm.value.phoneNumber,
      };

      this._orderService.createOrder(orderData).subscribe({
        next: (res) => {
          this.isLoading = false;
          alert('🥂 Order Placed Successfully!');
          this._router.navigate(['/order']);
          this._cart.clearCart().subscribe();
        },
        error: (err) => {
          this.isLoading = false;
          console.error('API Error:', err.error);
          this.errorMessage = err.error?.message || 'Error occurred';
        },
      });
    }
  }
}
