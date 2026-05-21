import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Cart } from '../../core/service/cart-service';

export const cartService: ResolveFn<any> = () => {
  const service = inject(Cart);
  return service.getLoggedUserCart();
};
