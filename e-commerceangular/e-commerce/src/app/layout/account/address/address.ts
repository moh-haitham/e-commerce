import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../../core/service/user-service';
import { IUserAddress, IUserRes, IUserAddressRes } from '../../../core/models/user.model';

@Component({
  selector: 'app-address',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './address.html',
  styleUrl: './address.css',
})
export class Address implements OnInit {
  addresses: IUserAddress[] = [];
  isLoading = true;
  
  isModalOpen = false;
  addressForm!: FormGroup;
  editingAddressId: string | null = null;
  isSaving = false;

  constructor(private userService: UserService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    this.loadAddresses();
  }

  initForm(): void {
    this.addressForm = this.fb.group({
      label: ['home', Validators.required],
      addressText: ['', [Validators.required, Validators.minLength(10)]],
      isDefault: [false],
    });
  }

  loadAddresses(): void {
    this.isLoading = true;
    this.userService.getMe().subscribe({
      next: (res: IUserRes) => {
        this.addresses = res.data.address || [];
        this.isLoading = false;
      },
      error: (err: any) => {
        console.error('Error loading addresses', err);
        this.isLoading = false;
      }
    });
  }

  openModal(address?: IUserAddress): void {
    this.isModalOpen = true;
    if (address && address._id) {
      this.editingAddressId = address._id;
      this.addressForm.patchValue({
        label: address.label,
        addressText: address.addressText,
        isDefault: address.isDefault
      });
    } else {
      this.editingAddressId = null;
      this.addressForm.reset({ label: 'home', isDefault: false });
    }
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.addressForm.reset();
    this.editingAddressId = null;
  }

  onSubmit(): void {
    if (this.addressForm.invalid) {
      this.addressForm.markAllAsTouched();
      return;
    }

    this.isSaving = true;
    const formValue = this.addressForm.value;
        const payload: { label: 'home' | 'work' | 'other'; addressText: string; isDefault: boolean } = {
      label: formValue.label,
      addressText: formValue.addressText,
      isDefault: formValue.isDefault
    };

    if (this.editingAddressId) {
      this.userService.updateAddress(this.editingAddressId, payload).subscribe({
        next: (res: IUserAddressRes) => {
          this.addresses = res.data;
          this.isSaving = false;
          this.closeModal();
        },
        error: (err: any) => {
          console.error('Failed to update address', err);
          this.isSaving = false;
        }
      });
    } else {
      this.userService.addAddress(payload).subscribe({
        next: (res: IUserAddressRes) => {
          this.addresses = res.data;
          this.isSaving = false;
          this.closeModal();
        },
        error: (err: any) => {
          console.error('Failed to add address', err);
          this.isSaving = false;
        }
      });
    }
  }

  deleteAddress(addressId?: string): void {
    if (!addressId) return;
    if (confirm('Are you sure you want to remove this address?')) {
      this.userService.removeAddress(addressId).subscribe({
        next: (res: IUserAddressRes) => {
          this.addresses = res.data;
        },
        error: (err: any) => {
          console.error('Failed to delete address', err);
        }
      });
    }
  }
}
