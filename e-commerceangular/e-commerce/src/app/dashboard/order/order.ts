import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardApiService } from '../../core/service/dashboard-api.service';
import { ToastService } from '../../core/service/toast.service';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order implements OnInit {
  orders: any[] = [];
  allowedStatuses = [
    'pending',
    'preparing',
    'shipped',
    'refused',
    'received',
    'cancelled',
    'returned'
  ];

  constructor(
    private _api: DashboardApiService,
    private _toast: ToastService
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this._api.getOrders().subscribe({
      next: (res) => {
        this.orders = res.data || [];
      },
      error: () => {
        this._toast.error('Failed to load orders');
      }
    });
  }

  updateStatus(order: any, newStatus: string): void {
    this._api.updateOrderStatus(order._id, newStatus).subscribe({
      next: (res) => {
        this._toast.success(`Order status updated to ${newStatus}`);
        order.status = newStatus;
      },
      error: (err) => {
        this._toast.error(err.error?.message || 'Failed to update status');
      }
    });
  }
}
