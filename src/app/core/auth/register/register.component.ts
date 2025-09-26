import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Component, inject, OnInit } from '@angular/core';
import { NgClass } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, NgClass, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  registerForm!: FormGroup;
  showPass: boolean = true;
  showRePass: boolean = true;
  successAlert: boolean = false;
  errorAlert: boolean = false;
  ngOnInit(): void {
    this.initForm();
  }

  // Register Form
  initForm(): void {
    this.registerForm = new FormGroup(
      {
        // Input Name
        name: new FormControl(null, [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(20),
        ]),
        // Input Email
        email: new FormControl(null, [Validators.required, Validators.email]),
        // Input Password
        password: new FormControl(null, [
          Validators.required,
          Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/),
        ]),
        // Input RePassword
        rePassword: new FormControl(null, [
          Validators.required,
          Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/),
        ]),
        // Input Phone
        phone: new FormControl(null, [
          Validators.required,
          Validators.pattern(/^(010|011|012|015)[0-9]{8}$/),
        ]),

        //
      },
      { validators: this.confirmPassword }
    );
  }

  // Confirm Password
  confirmPassword(group: AbstractControl) {
    return group.get('password')?.value === group.get('rePassword')?.value
      ? null
      : { mismatch: true };
  }
  // Submit Form To Api
  submitForm(): void {
    if (this.registerForm.valid) {
      this.authService.registerForm(this.registerForm.value).subscribe({
        next: (res) => {
          console.log(res.message);
          this.successAlert = true;
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);

          setTimeout(() => {
            this.successAlert = false;
          }, 1500);
        },
        error: (err) => {
          this.errorAlert = true;
          console.log(err.error.message);
          setTimeout(() => {
            this.errorAlert = false;
          }, 3000);

          console.log(this.registerForm);
        },
      });
    }
  }
}
