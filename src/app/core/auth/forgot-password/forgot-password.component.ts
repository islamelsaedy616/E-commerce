import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import e from 'express';

@Component({
  selector: 'app-forgot-password',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css',
})
export class ForgotPasswordComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  success: boolean = false;
  massError: string = '';
  resetCodeError: string = '';
  passwordError: string = '';

  Step: number = 1;
  showPass: boolean = false;
  email!: FormGroup;
  code!: FormGroup;
  password!: FormGroup;

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.email = this.fb.group({
      email: [null, [Validators.required]],
    });

    this.code = this.fb.group({
      resetCode: [null, [Validators.required]],
    });

    this.password = this.fb.group({
      email: [null, [Validators.required]],
      newPassword: [null, [Validators.required]],
    });
  }

  submitEmail(): void {
    this.authService.forgotPassword(this.email.value).subscribe({
      next: (res) => {
        console.log(res.statusMsg);
        if (res.statusMsg === 'success') {
          this.Step = 2;
        }

        this.massError = '';
      },
      error: (err) => {
        if (err.status === 404) {
          this.massError = 'Email not found';
        } else {
          this.massError = 'Something went wrong. Please try again later.';
        }
        setTimeout(() => {
          this.massError = '';
        }, 3000);
      },
    });
  }

  submitCode(): void {
    this.authService.verifyResetCode(this.code.value).subscribe({
      next: (res) => {
        if (res.status === 'Success') {
          this.Step = 3;
        }
        console.log(res);
      },
      error: (err) => {
        console.log(err.error.message);
        this.resetCodeError = err.error.message;
        setTimeout(() => {
          this.resetCodeError = '';
        }, 3000);
      },
    });
  }
  resetPassword(): void {
    this.authService.resetPassword(this.password.value).subscribe({
      next: (res) => {
        this.success = true;
        setTimeout(() => {
          this.success = false;
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
