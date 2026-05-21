import { Component, OnInit } from '@angular/core';
import { Cart } from '../../core/service/cart-service';
import { ICart } from '../../core/models/cart.model';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink, Router } from '@angular/router'; // ضفنا الـ Router هنا
import { environment } from '../../../environments/environment';
import { AuthService } from '../../core/service/auth-service'; // ضفنا الـ AuthService هنا

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css'],
})
export class CartComponent implements OnInit {
  cartDetails: ICart | null = null;
  cartItemss!: any[];
  isLoading = true;
  staticURL = environment.staticFilesURL;

  constructor(
    private _cartservice: Cart,
    private route: ActivatedRoute,
    private _authService: AuthService, 
    private router: Router, 
  ) {}

  ngOnInit(): void {

    const resolvedData = this.route.snapshot.data['cartData'];
    if (resolvedData && resolvedData.data) {
      this.cartDetails = resolvedData.data;
      this.cartItemss = resolvedData.data.cartItems || [];
      this.isLoading = false;
  this.updateHeaderCount();
    } else {
      this.getCart();
    }
  }
  getCart(): void {
    this.isLoading = true;
    this._cartservice.getLoggedUserCart().subscribe({
      next: (res) => {
        this.cartDetails = res.data;
        this.cartItemss = res.data?.cartItems || [];
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching cart:', err);
        this.isLoading = false;
      },
    });
  }
  proceedToCheckout(): void {
    const isLoggedIn = !!this._authService.checkIflogedInAndReturntoken();

    if (isLoggedIn) {
      this.router.navigate(['/checkout']);
    } else {
      alert(
        'Your shopping bag is ready, but you need to log in or sign up to complete your luxury checkout securely.',
      );
      this.router.navigate(['/signup']);
    }
  }
  removeItem(productId: string): void {
    if (!productId) return;

    if (this.cartItemss) {
      this.cartItemss = this.cartItemss.filter(
        (item) => item.productId?._id !== productId,
      );
      this.recalculateCartLocally();
    }

    this._cartservice.removeItem(productId).subscribe({
      next: () => {
        console.log('Product removed from server successfully.');
      },
      error: (err) => {
        console.error('Failed to remove item from server, reverting...', err);
        this.getCart();
      },
    });
  }
  updateQty(productId: string, count: number): void {
    if (!productId || count < 1) return;

    if (this.cartItemss) {
      const targetItem = this.cartItemss.find(
        (item) => item.productId?._id === productId,
      );
      if (targetItem) {
        targetItem.quantity = count;
        this.recalculateCartLocally();
      }
    }

    this._cartservice.updateCartItemQuantity(productId, count).subscribe({
      next: () => {
        console.log('Quantity updated on server.');
      },
      error: (err) => {
        console.error('Failed to update quantity on server, reverting...', err);
        this.getCart();
      },
    });
  }
  private recalculateCartLocally(): void {
    if (!this.cartItemss) return;

    this.updateHeaderCount();

    const newTotalPrice = this.cartItemss.reduce((acc: number, item) => {
      const itemPrice = item.price || item.productId?.price || 0;
      return acc + itemPrice * (item.quantity || 1);
    }, 0);

    if (this.cartDetails) {
      this.cartDetails.totalPrice = newTotalPrice;
      this.cartDetails.cartItems = this.cartItemss;
    } else {
      this.cartDetails = {
        cartItems: this.cartItemss,
        totalPrice: newTotalPrice,
      } as ICart;
    }
  }
  private updateHeaderCount(): void {
    const totalCount =
      this.cartItemss?.reduce(
        (acc: number, item) => acc + (item.quantity || 0),
        0,
      ) || 0;
    this._cartservice.updateCartCount(totalCount);
  }
}
