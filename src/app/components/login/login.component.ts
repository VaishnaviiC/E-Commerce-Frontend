import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from 'src/app/models/user';
import { UserService } from 'src/app/services/user.service';
import { HeaderService } from 'src/app/services/header.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm!: FormGroup;
  errorMessage: string = '';
  isPasswordVisible: boolean = false;
  isForgotPasswordModalOpen: boolean = false;
  forgotPasswordForm!: FormGroup;
  isNewPasswordVisible = false;
  isConfirmPasswordVisible = false;
  successMessage: any;
  forgotPasswordErrorMessage: string = '';


  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    private headerService: HeaderService
  ) { }

  ngOnInit() {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });

    this.forgotPasswordForm = this.fb.group({
      username: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(8),
        Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&#])[A-Za-z\\d@$!%*?&#]{8,}$')
      ]],
      confirmPassword: ['', [Validators.required]],
    });
  }

  togglePasswordVisibility() {
    this.isPasswordVisible = !this.isPasswordVisible;
  }

  login() {
    if (this.loginForm.valid) {
      const user: User = this.loginForm.value;

      this.userService.login(user).subscribe(
        (response) => {
          const { firstName, username, id: userId } = response;

          localStorage.setItem('userId', userId.toString());
          this.headerService.setLoginState(firstName, username);

          this.router.navigate(['/home']);
          this.errorMessage = '';
        },
        (error) => {
          console.error('Login error:', error);
          if (error.status === 401) {
            this.errorMessage = error.error?.error || 'Invalid credentials. Please try again.';
          } else {
            this.errorMessage = 'An unexpected error occurred. Please try again later.';
          }
        }
      );
    }
  }

  closeDialog() {
    this.router.navigate(['/home']);
  }

  goToSignup() {
    this.router.navigate(['/signup']);
  }

  toggleNewPasswordVisibility() {
    this.isNewPasswordVisible = !this.isNewPasswordVisible;
  }

  toggleConfirmPasswordVisibility() {
    this.isConfirmPasswordVisible = !this.isConfirmPasswordVisible;
  }

  openForgotPassword() {
    this.isForgotPasswordModalOpen = true;
  }

  closeForgotPasswordModal() {
    this.isForgotPasswordModalOpen = false;
    this.forgotPasswordForm.reset();
    this.forgotPasswordErrorMessage = '';
  }

  submitForgotPassword() {
    if (this.forgotPasswordForm.valid) {
      const { username, newPassword, confirmPassword } = this.forgotPasswordForm.value;

      if (newPassword !== confirmPassword) {
        this.forgotPasswordErrorMessage = 'Passwords do not match.';
        return;
      }

      this.userService.forgotPassword(username, newPassword).subscribe(
        (response: any) => {
          if (response && response.message) {
            this.successMessage = response.message;
          }
          this.closeForgotPasswordModal();
          this.router.navigate(['/login']);
        },
        (error) => {
          if (error.status === 401) {
            this.forgotPasswordErrorMessage = error.error?.error || 'Invalid username. Please try again.';
          }else if (error.status === 400) {
            this.forgotPasswordErrorMessage = 'Failed to update password. Please try again.';
          }else {
            this.forgotPasswordErrorMessage = 'An unexpected error occurred. Please try again later.';
          }
        }
      );
    }
  }
}
