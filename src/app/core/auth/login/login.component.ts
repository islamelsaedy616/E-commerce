import { Router, RouterLink } from '@angular/router';
import { Component, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  Validators,
  ɵInternalFormsSharedModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-login',
  imports: [RouterLink, ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);
  private readonly cookieService = inject(CookieService);
  showPass: boolean = true;
  errorMessage: string = '';
  loginForm = new FormGroup({
    email: new FormControl(null, [Validators.required]),
    password: new FormControl(null, [Validators.required]),
  });

  submitForm(): void {
    this.authService.loginForm(this.loginForm.value).subscribe({
      next: (res) => {
        console.log(res);

        // Get Token
        this.cookieService.set('token', res.token);

        if (res.message === 'success') {
          this.router.navigate(['/home']);
        }
      },
      error: (err) => {
        console.log(err);

        this.errorMessage = err.error.message;
        setTimeout(() => {
          this.errorMessage = '';
        }, 3000);
      },
    });
  }
}
