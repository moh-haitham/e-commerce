import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { Cart } from '../../../core/service/cart-service';
import { AuthService } from '../../../core/service/auth-service';
import { ProductStoreService } from '../../../core/service/product-store.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponent implements OnInit, OnDestroy {
  isSearchOpen: boolean = false;
  cartCount: number = 0;
  isLoggedIn: boolean = false;

  private subs = new Subscription();

  constructor(
    private _cart: Cart,
    private _auth: AuthService,
    private _cd: ChangeDetectorRef,
    private _productStore: ProductStoreService,
    private _router: Router
  ) {}

  ngOnInit(): void {
    this.subs.add(
      this._cart.cartCount$.subscribe((c) => {
        this.cartCount = c;
        this._cd.detectChanges();
      }),
    );

    this.subs.add(
      this._auth.getUserStatus().subscribe((user) => {
        this.isLoggedIn = !!user;
      }),
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
  toggleSearch(): void {
    this.isSearchOpen = !this.isSearchOpen;
  }

  onSearch(query: string): void {
    this._productStore.setSearchQuery(query);
    this.isSearchOpen = false;
    this._router.navigate(['/productlist']);
  }

  logout(): void {
    this._auth.logout();
  }
}
