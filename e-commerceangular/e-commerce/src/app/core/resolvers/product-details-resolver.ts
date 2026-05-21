import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ProductService } from '../service/product-service'; // تأكد من مسار السيرفس عندك
import { IproductRes } from '../models/product.model';

export const productDetailsResolver: ResolveFn<IproductRes> = (route, state) => {
  const productService = inject(ProductService);
  const slug = route.paramMap.get('slug');
  if (!slug) {
    throw new Error('Product slug is missing in route configuration');
  }
  return productService.getproductDetails(slug);
};
