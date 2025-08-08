import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { User } from 'src/app/models/user';
import { UserService } from 'src/app/services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  signupForm!: FormGroup;
  countries = ['USA', 'India', 'Canada'];
  states: string[] = [];
  cities: string[] = [];
  successMessage: string = '';
  errorMessage: string = '';
  isSubmitting: boolean | undefined;
  isPasswordVisible: boolean = false;
  isPopupVisible: boolean = false;

  constructor(private fb: FormBuilder, private userService: UserService, private router: Router) { }


  ngOnInit() {
    this.signupForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.maxLength(30)]],
      lastName: ['', [Validators.required, Validators.maxLength(30)]],
      email: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9._]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,6}$')]],
      phoneNumber: ['', [Validators.required, Validators.pattern('\\d{10}')]],
      address1: ['', [Validators.required, Validators.maxLength(30)]],
      address2: ['', [Validators.required, Validators.maxLength(30)]],
      country: ['', Validators.required],
      state: ['', Validators.required],
      city: ['', Validators.required],
      pincode: ['', [Validators.required, Validators.pattern('\\d{6}')]],
      username: ['', [Validators.required, Validators.maxLength(20), Validators.pattern('^(?=.*[a-zA-Z])(?=.*\\d)[a-zA-Z0-9]{1,20}$')]],
      password: ['', [Validators.required, Validators.minLength(8),
                      Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&#])[A-Za-z\\d@$!%*?&#]{8,}$')
                ]],
    });

    this.signupForm.get('country')?.valueChanges.subscribe((country) => {
      this.onCountryChange(country);
    });

    this.signupForm.get('state')?.valueChanges.subscribe((state) => {
      this.onStateChange(state);
    });
  }

  private countryStateMap = new Map<string, string[]>([
    ['India', ['Karnataka', 'Maharashtra']],
    ['USA', ['California', 'New York']],
    ['Canada', ['Ontario', 'Quebec']],
  ]);

  private stateCityMap = new Map<string, string[]>([
    ['Karnataka', ['Bangalore', 'Mysore']],
    ['Maharashtra', ['Mumbai', 'Pune']],
    ['California', ['Los Angeles', 'San Francisco']],
    ['New York', ['New York City', 'Buffalo']],
    ['Ontario', ['Toronto', 'Ottawa']],
    ['Quebec', ['Montreal', 'Quebec City']],
  ]);

  onCountryChange(country: string) {
    this.states = this.countryStateMap.get(country) || [];
    this.cities = [];
    this.signupForm.get('state')?.reset();
    this.signupForm.get('city')?.reset();
  }

  onStateChange(state: string) {
    this.cities = this.stateCityMap.get(state) || [];
    this.signupForm.get('city')?.reset();
  }

  togglePasswordVisibility() {
    this.isPasswordVisible = !this.isPasswordVisible;
  }
  goToLogin() {
    this.router.navigate(['/login']);
  }

  signup() {
    if (this.signupForm.valid) {
      const user: User = this.signupForm.value;

      this.isSubmitting = true;

      this.userService.signup(user).subscribe(
        (response: any) => {
          if (response && response.message) {
            this.successMessage = response.message;  
          } else {
            this.successMessage = 'User registered successfully'; 
          }

          this.errorMessage = '';
          this.signupForm.reset();
          this.isSubmitting = false;
          this.isPopupVisible = true;
        },
      (error: any) => {
        this.isSubmitting = false;

        if (error.status === 409) {
          this.errorMessage = error.error?.error || 'An unknown error occurred. Please try again.';
        } else if (error.status === 400) {
          this.errorMessage = 'Bad request. Please check your input fields.';
        } else {
          this.errorMessage = 'Error during sign up. Please try again.';
        }
        this.successMessage = '';
      }
    );

    } else {
      this.signupForm.markAllAsTouched();
      this.errorMessage = 'Please fill out all required fields correctly.';
      this.successMessage = '';
    }
  }

  resetForm() {
    this.signupForm.reset();
    this.successMessage = '';
    this.errorMessage = '';
  }

  closePopup() {
    this.isPopupVisible = false; 
    this.router.navigate(['/login']); 
  }

  closeDialog() {
    this.resetForm();
    this.router.navigate(['/home']);
  }
}

