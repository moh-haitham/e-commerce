import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; // مهم جداً عشان الـ currency والـ @if
import { Iproduct } from '../../../core/models/product.model'; // تأكد من المسار عندك
import { environment } from '../../../../environments/environment'; // تأكد من المسار
import { Cart } from '../../../core/service/cart-service'; // تأكد من مسار سيرفيس الكارت

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  @Input() myProduct!: Iproduct;

  staicURL = environment.staticFilesURL ;
  constructor(private _cartservice: Cart) {}
  onAddToCart(event: Event, id: string): void {
    event.stopPropagation(); 

    this._cartservice.addToCart(id).subscribe({
      next: (res) => {
        alert('Added to Shopping Bag! 👜🥂');
        console.log(res);
      },
      error: (err) => console.error('Error adding to cart:', err),
    });
  }
}
