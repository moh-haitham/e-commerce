import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../../../core/service/user-service';
import { IUserRes } from '../../../core/models/user.model';

@Component({
  selector: 'app-accountsetting',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './accountsetting.html',
  styleUrl: './accountsetting.css',
})
export class Accountsetting implements OnInit {
  profileForm!: FormGroup;
  isLoading = false;
  isSaving = false;
  successMessage = '';
  errorMessage = '';

  constructor(private fb: FormBuilder, private userService: UserService) {}

  ngOnInit(): void {
    this.initForm();
    this.loadProfile();
  }

  initForm(): void {
    this.profileForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: [{ value: '', disabled: true }],
      mobile: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
      gender: ['male', [Validators.required]],
    });
  }

  loadProfile(): void {
    this.isLoading = true;
    this.userService.getMe().subscribe({
      next: (res: IUserRes) => {
        if (res.data) {
          this.profileForm.patchValue({
            name: res.data.name,
            email: res.data.email,
            mobile: res.data.mobile,
            gender: res.data.gender || 'male',
          });
        }
        this.isLoading = false;
      },
      error: (err: any) => {
        console.error('Failed to load profile', err);
        this.errorMessage = 'Failed to load profile details.';
        this.isLoading = false;
      },
    });
  }

  onSubmit(): void {
    if (this.profileForm.valid) {
      this.isSaving = true;
      this.successMessage = '';
      this.errorMessage = '';

      const updateData = {
        name: this.profileForm.value.name,
        mobile: this.profileForm.value.mobile,
        gender: this.profileForm.value.gender,
      };

      this.userService.updateMe(updateData).subscribe({
        next: (res: IUserRes) => {
          this.isSaving = false;
          this.successMessage = 'Profile updated successfully!';
          setTimeout(() => (this.successMessage = ''), 3000);
        },
        error: (err: any) => {
          this.isSaving = false;
          console.error('Update failed', err);
          this.errorMessage = err.error?.message || 'Failed to update profile.';
        },
      });
    } else {
      this.profileForm.markAllAsTouched();
    }
  }
}
