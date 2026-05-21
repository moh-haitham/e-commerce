import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProductStoreService } from '../../core/service/product-store.service';
import { Iproduct } from '../../core/models/product.model';
import { Product } from './product/product';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, Product],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit, OnDestroy {
  productsList: Iproduct[] = [];
  categories: any[] = [];
  subcategories: any[] = [];
  isLoading: boolean = true;
  private subs = new Subscription();

  constructor(
    private _productStore: ProductStoreService,
    private _activeRoute: ActivatedRoute,
    private _cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    // 1. Trigger initial load of all products
    this._productStore.loadProducts();

    // 2. Subscribe to loading state
    this.subs.add(
      this._productStore.loading$.subscribe((loading: boolean) => {
        this.isLoading = loading;
        this._cdr.detectChanges();
      })
    );

    // 3. Subscribe to the derived filtered and sorted products
    this.subs.add(
      this._productStore.filteredProducts$.subscribe((products: Iproduct[]) => {
        this.productsList = products;
        this._cdr.detectChanges();
      })
    );

    // Subscribe to categories and subcategories for the filter sidebar
    this.subs.add(
      this._productStore.categories$.subscribe((cats: any[]) => {
        this.categories = cats;
        this._cdr.detectChanges();
      })
    );
    this.subs.add(
      this._productStore.subcategories$.subscribe((subcats: any[]) => {
        this.subcategories = subcats;
        this._cdr.detectChanges();
      })
    );

    // 4. Listen to URL params to seed the store filters
    this.subs.add(
      this._activeRoute.queryParams.subscribe((params) => {
        const catId = params['category'];
        const subcatId = params['subcategory'];
        
        if (catId) {
          this._productStore.setCategoryFilter(catId);
        } else {
          this._productStore.setCategoryFilter('');
        }
        
        if (subcatId) {
          this._productStore.setSubcategoryFilter(subcatId);
        } else {
          this._productStore.setSubcategoryFilter('');
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
    // Reset store filters when leaving the page
    this._productStore.resetFilters();
  }

  // Filter & Sort Action Methods
  onSortChange(event: any): void {
    this._productStore.setSortBy(event.target.value);
  }
  
  onCategoryFilter(catId: string): void {
    this._productStore.setCategoryFilter(catId);
  }
  
  onSubcategoryFilter(subcatId: string): void {
    this._productStore.setSubcategoryFilter(subcatId);
  }
  
  onPriceFilter(min: number | null, max: number | null): void {
    this._productStore.setPriceRange(min, max);
  }
  
  clearFilters(): void {
    this._productStore.resetFilters();
  }
}
