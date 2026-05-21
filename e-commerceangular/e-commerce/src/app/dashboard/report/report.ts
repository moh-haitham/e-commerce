import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DashboardApiService } from '../../core/service/dashboard-api.service';
import { ToastService } from '../../core/service/toast.service';

@Component({
  selector: 'app-report',
  imports: [CommonModule, FormsModule],
  templateUrl: './report.html',
  styleUrl: './report.css',
})
export class Report implements OnInit {
  startDate: string = '';
  endDate: string = '';
  isLoading: boolean = false;

  overallStats: {
    totalRevenue: number;
    totalQuantitySold: number;
    totalOrdersCount: number;
  } = {
    totalRevenue: 0,
    totalQuantitySold: 0,
    totalOrdersCount: 0
  };

  topProducts: any[] = [];
  topCustomers: any[] = [];
  monthlySales: any[] = [];
  maxMonthlyRevenue: number = 1;

  private monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  constructor(
    private _dashboardApi: DashboardApiService,
    private _toast: ToastService
  ) {}

  ngOnInit(): void {
    this.loadReport();
  }

  loadReport(): void {
    this.isLoading = true;
    this._dashboardApi.getSalesReport(this.startDate, this.endDate).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response && response.data) {
          const data = response.data;
          
          if (data.overallStats && data.overallStats.length > 0) {
            this.overallStats = {
              totalRevenue: data.overallStats[0].totalRevenue || 0,
              totalQuantitySold: data.overallStats[0].totalQuantitySold || 0,
              totalOrdersCount: data.overallStats[0].totalOrdersCount || 0
            };
          } else {
            this.overallStats = { totalRevenue: 0, totalQuantitySold: 0, totalOrdersCount: 0 };
          }

          this.topProducts = data.topProducts || [];
          this.topCustomers = data.topCustomers || [];
          this.monthlySales = data.monthlySales || [];

          if (this.monthlySales.length > 0) {
            const revenues = this.monthlySales.map(m => m.revenue || 0);
            this.maxMonthlyRevenue = Math.max(...revenues, 1);
          } else {
            this.maxMonthlyRevenue = 1;
          }

          this._toast.success('Sales report updated successfully');
        }
      },
      error: (err) => {
        this.isLoading = false;
        console.error(err);
        this._toast.error(err?.error?.message || 'Failed to fetch sales reports');
      }
    });
  }

  getBarHeight(revenue: number): number {
    if (!revenue || this.maxMonthlyRevenue === 0) return 0;
    return Math.max((revenue / this.maxMonthlyRevenue) * 100, 8); // Minimum height of 8% for short columns
  }

  getMonthName(monthNum: number): string {
    if (monthNum < 1 || monthNum > 12) return '';
    return this.monthNames[monthNum - 1];
  }

  getInitials(name: string): string {
    if (!name) return '??';
    return name.split(' ')
      .map(part => part.charAt(0))
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }
}
