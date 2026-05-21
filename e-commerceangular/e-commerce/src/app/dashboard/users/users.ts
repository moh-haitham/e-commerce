import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardApiService } from '../../core/service/dashboard-api.service';
import { ToastService } from '../../core/service/toast.service';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users implements OnInit {
  users: any[] = [];

  constructor(
    private _api: DashboardApiService,
    private _toast: ToastService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    console.log('Loading users from API...');
    this._api.getUsers().subscribe({
      next: (res) => {
        console.log('Users API response received:', res);
        this.users = (res.data || []).map((u: any) => ({
          ...u,
          isActive: u.isActive !== false
        }));
        console.log('Processed users:', this.users);
      },
      error: (err) => {
        console.error('Error loading users from API:', err);
        this._toast.error('Failed to load user registry');
      }
    });
  }

  updateUser(user: any, newRole: string): void {
    this._api.updateUserStatus(user._id, { role: newRole }).subscribe({
      next: () => {
        this._toast.success(`${user.name}'s role updated to ${newRole} successfully`);
        user.role = newRole;
      },
      error: (err) => {
        this._toast.error(err.error?.message || 'Failed to update user role');
      }
    });
  }

  toggleUserStatus(user: any): void {
    const nextStatus = !user.isActive;
    this._api.updateUserStatus(user._id, { isActive: nextStatus }).subscribe({
      next: () => {
        this._toast.success(`${user.name} status set to ${nextStatus ? 'Active' : 'Inactive'}`);
        user.isActive = nextStatus;
      },
      error: (err) => {
        this._toast.error(err.error?.message || 'Failed to toggle user status');
      }
    });
  }
}
