import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../core/service/order-service';

@Component({
  selector: 'app-orderclient',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './orderclient.html',
  styleUrl: './orderclient.css',
})
export class Orderclient implements OnInit {
  orders: any[] = [];
  isLoading: boolean = true;
  errorMessage: string = '';

  constructor(
    private orderService: OrderService,
    private _cd: ChangeDetectorRef, 
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orderService.getMyOrders().subscribe({
      next: (response) => {
        this.orders = response.data;
        this.isLoading = false;
        this._cd.detectChanges(); 
      },
      error: (err) => {
        this.errorMessage = err.error.message || 'حدث خطأ أثناء جلب الطلبات';
        this.isLoading = false;
        this._cd.detectChanges();
      },
    });
  }

  cancelOrder(orderId: string): void {
    if (confirm('هل أنت متأكد من رغبتك في إلغاء هذا الطلب؟')) {
      this.orderService.cancelOrder(orderId).subscribe({
        next: () => {
          alert('تم إلغاء الطلب بنجاح');
          this.loadOrders();
        },
        error: (err) => {
          alert(err.error.message || 'لا يمكن إلغاء الطلب حالياً');
        },
      });
    }
  }
}
