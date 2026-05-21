import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../core/service/product-service';
import { Cart } from '../../core/service/cart-service';
import { Iproduct } from '../../core/models/product.model';
import { environment } from '../../../environments/environment';
import { Product } from '../product-list/product/product';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, Product],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  myproduct!: Iproduct;
  myproductList: Iproduct[] = [];
  staticURL = environment.staticFilesURL;
  activeImage: string = '';
  isAdding = false;

  constructor(
    private _activeRoute: ActivatedRoute,
    private _productService: ProductService,
    private _cart: Cart,
    private _cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this._activeRoute.data.subscribe({
      next: (response) => {
        if (response['productData']?.data) {
          this.myproduct = response['productData'].data;

          this.activeImage =
            this.myproduct.images?.length > 0 ? this.myproduct.images[0] : '';
          const categoryId = this.myproduct.categoryId?._id;
          const currentProductId = this.myproduct._id;
          if (categoryId && currentProductId) {
            this.fetchStrictRelatedProducts(categoryId, currentProductId);
          }

          this._cdr.detectChanges();
        }
      },
      error: (err) => console.error('Error in route resolver:', err),
    });
  }

  private fetchStrictRelatedProducts(
    categoryId: string,
    currentProductId: string,
  ): void {
    this._productService
      .getRelatedProducts(categoryId, currentProductId)
      .subscribe({
        next: (res) => {
          if (res?.data) {
            this.myproductList = res.data;
            this._cdr.detectChanges();
          }
        },
        error: (err) => console.error('Error fetching related products:', err),
      });
  }

  changeActiveImage(img: string): void {
    this.activeImage = img;
  }

  addToCart(id: string): void {
    if (this.isAdding || !id) return;
    this.isAdding = true;

    this._cart.addToCart(id).subscribe({
      next: () => {
        alert('Product added to your luxury bag! 🥂');
        this.isAdding = false;
      },
      error: (err) => {
        console.error('Error adding to cart:', err);
        this.isAdding = false;
      },
    });
  }
}
