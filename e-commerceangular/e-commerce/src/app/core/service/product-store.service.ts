import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ProductService } from './product-service';
import { Iproduct } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductStoreService {
  private _products = new BehaviorSubject<Iproduct[]>([]);
  private _categories = new BehaviorSubject<any[]>([]);
  private _subcategories = new BehaviorSubject<any[]>([]);
  private _loading = new BehaviorSubject<boolean>(false);
  private _searchQuery = new BehaviorSubject<string>('');
  private _categoryFilter = new BehaviorSubject<string>('');
  private _subcategoryFilter = new BehaviorSubject<string>('');
  private _minPrice = new BehaviorSubject<number | null>(null);
  private _maxPrice = new BehaviorSubject<number | null>(null);
  private _sortBy = new BehaviorSubject<string>('newest');
  public readonly products$ = this._products.asObservable();
  public readonly categories$ = this._categories.asObservable();
  public readonly subcategories$ = this._subcategories.asObservable();
  public readonly loading$ = this._loading.asObservable();

  public readonly searchQuery$ = this._searchQuery.asObservable();
  public readonly categoryFilter$ = this._categoryFilter.asObservable();
  public readonly subcategoryFilter$ = this._subcategoryFilter.asObservable();
  public readonly minPrice$ = this._minPrice.asObservable();
  public readonly maxPrice$ = this._maxPrice.asObservable();
  public readonly sortBy$ = this._sortBy.asObservable();
  public readonly filteredProducts$: Observable<Iproduct[]> = combineLatest([
    this._products,
    this._searchQuery,
    this._categoryFilter,
    this._subcategoryFilter,
    this._minPrice,
    this._maxPrice,
    this._sortBy,
  ]).pipe(
    map(([products, search, cat, subcat, minPrice, maxPrice, sort]) => {
      let filtered = [...products];
      if (search.trim()) {
        const query = search.toLowerCase().trim();
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(query) ||
            p.description?.toLowerCase().includes(query)
        );
      }
      if (cat) {
        filtered = filtered.filter((p) => {
          const categoryId = typeof p.categoryId === 'object' && p.categoryId ? p.categoryId._id : p.categoryId;
          return categoryId === cat;
        });
      }
      if (subcat) {
        filtered = filtered.filter((p) => {
          const subcategoryId = typeof p.subcategoryId === 'object' && p.subcategoryId ? p.subcategoryId._id : p.subcategoryId;
          return subcategoryId === subcat;
        });
      }
      if (minPrice !== null) {
        filtered = filtered.filter((p) => p.price >= minPrice);
      }
      if (maxPrice !== null) {
        filtered = filtered.filter((p) => p.price <= maxPrice);
      }
      switch (sort) {
        case 'price-asc':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'name-asc':
          filtered.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case 'name-desc':
          filtered.sort((a, b) => b.name.localeCompare(a.name));
          break;
        case 'newest':
        default:
          filtered.sort((a, b) => {
            const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
            const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
            return dateB - dateA;
          });
          break;
      }

      return filtered;
    })
  );

  constructor(private _productService: ProductService) {}

  loadProducts(): void {
    this._loading.next(true);
    this._productService.getproducts().subscribe({
      next: (res) => {
        this._products.next(res.data || []);
        this._loading.next(false);
      },
      error: (err) => {
        console.error('Error loading products', err);
        this._loading.next(false);
      },
    });

    this._productService.getCategories().subscribe({
      next: (res) => {
        this._categories.next(res.data || []);
      },
      error: (err) => {
        console.error('Error loading categories', err);
      },
    });

    this._productService.getAllSubCategories().subscribe({
      next: (res: any) => {
        this._subcategories.next(res.data || []);
      },
      error: (err) => {
        console.error('Error loading subcategories', err);
      },
    });
  }

  setSearchQuery(query: string): void {
    this._searchQuery.next(query);
  }

  setCategoryFilter(catId: string): void {
    this._categoryFilter.next(catId);
  }

  setSubcategoryFilter(subcatId: string): void {
    this._subcategoryFilter.next(subcatId);
  }

  setPriceRange(min: number | null, max: number | null): void {
    this._minPrice.next(min);
    this._maxPrice.next(max);
  }

  setSortBy(sort: string): void {
    this._sortBy.next(sort);
  }

  resetFilters(): void {
    this._searchQuery.next('');
    this._categoryFilter.next('');
    this._subcategoryFilter.next('');
    this._minPrice.next(null);
    this._maxPrice.next(null);
    this._sortBy.next('newest');
  }
}
