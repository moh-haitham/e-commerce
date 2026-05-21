import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ProductService } from '../service/product-service';
import { catchError, of } from 'rxjs';

export const subCategoryResolver: ResolveFn<any> = (route, state) => {
  const _productService = inject(ProductService);
  const catId = route.paramMap.get('id');
  if (catId) {
    return _productService.getSubCategoriesByCatId(catId).pipe(
      catchError((err) => {
        console.error('Resolver Error:', err);
        return of({ data: [] }); 
      }),
    );
  } else {
    return _productService.getAllSubCategories().pipe(
      catchError((err) => {
        console.error('Resolver Error:', err);
        return of({ data: [] });
      }),
    );
  }
};
