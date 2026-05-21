import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ICancomponentDeactivate } from '../../core/models/canDeactivate.model';
import { AuthService } from '../../core/service/auth-service';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup implements ICancomponentDeactivate {
  constructor(
    private _authService: AuthService,
    private _router: Router,
  ) {}

  canDeactivate() {
    if (this.signUp.dirty) {
      return confirm('Are you sure you want to leave without signing up?');
    }
    return true;
  }
  signUp = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    mobile: new FormControl('', [Validators.required]), // مهم جداً للباك إند
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
    ]),
    gender: new FormControl('male'),
  });

  isLoading: boolean = false;
  errorMessage: string = '';

  onSubmit() {
    if (this.signUp.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      this._authService.register(this.signUp.value).subscribe({
        next: (res) => {
          this.isLoading = false;
          console.log('Registration successful', res);

          this.signUp.markAsPristine();
          this._router.navigate(['/login']);
        },
        error: (err) => {
          this.isLoading = false;
          console.error('Registration failed', err);
          this.errorMessage =
            err.error?.message || 'Something went wrong, please try again.';
        },
      });
    } else {
      this.signUp.markAllAsTouched();
    }
  }
}
