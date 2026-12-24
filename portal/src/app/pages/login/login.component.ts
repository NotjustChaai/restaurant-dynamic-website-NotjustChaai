import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  email: any = '';
  password: any = '';
  showPassword: any = false;
  isLoading: any = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private toastr: ToastrService,
  ) {
    // If already logged in, redirect to dashboard
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/dashboard']);
    }
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
    this.cdr.detectChanges();
  }

  onSubmit() {
    if (!this.email || !this.password) {
      this.toastr.error('Please enter email and password', 'Validation Error');
      return;
    }

    this.isLoading = true;
    this.cdr.detectChanges();

    this.authService.login(this.email, this.password).subscribe({
      next: (response: any) => {
        this.isLoading = false;
        if (response.success) {
          this.toastr.success('Login successful!', 'Success');
          this.router.navigate(['/dashboard']);
        } else {
          this.toastr.error(
            response.error || response.message || 'Login failed. Please try again.',
            'Error',
          );
        }
        this.cdr.detectChanges();
      },
      error: (error: any) => {
        console.error('Login Error:', error);
        this.isLoading = false;
        this.toastr.error(
          error.error?.message || 'Failed to connect to server. Please try again.',
          'Error',
        );
        this.cdr.detectChanges();
      },
    });
  }
}
