import { ActivatedRoute, Router } from '@angular/router';
import { NgClass } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CartService } from '../cart/services/cart.service';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, NgClass],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly cartService = inject(CartService);
  isSuccess: boolean = false;
  errorAlert: boolean = false;
  formAddress!: FormGroup;
  idCart: string | null = null;
  payment = new FormControl(null, [Validators.required]);

  ngOnInit(): void {
    this.intiForm();
    this.getIdCart();
  }

  intiForm(): void {
    this.formAddress = this.fb.group({
      shippingAddress: this.fb.group({
        details: [null, [Validators.required]],
        city: [null, [Validators.required]],
        phone: [
          null,
          [
            Validators.required,
            Validators.pattern(/^(010|011|012|015)[0-9]{8}$/),
          ],
        ],
      }),
    });
  }

  getIdCart(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (urlParam) => {
        this.idCart = urlParam.get('id');
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  submitForm(): void {
    if (this.formAddress.valid && this.payment.valid) {
      console.log('yes valid');
      this.errorAlert = false;

      if (this.payment.value === 'visa') {
        this.cartService
          .checkoutSession(this.idCart, this.formAddress.value)
          .subscribe({
            next: (res) => {
              if (res.status === 'success') {
                window.open(res.session.url, '_self');
              }
            },
            error: (err) => {
              console.log(err);
            },
          });

        console.log('visa');
      } else if (this.payment.value === 'cash') {
        console.log('cash');

        this.cartService
          .cashOrder(this.idCart, this.formAddress.value)
          .subscribe({
            next: (res) => {
              console.log(res);

              if (res.status === 'success') {
                this.isSuccess = true;

                setTimeout(() => {
                  this.router.navigate(['/home']);
                }, 2000);
              }
            },
            error: (err) => {
              console.log(err);
            },
          });
      }
    } else {
      console.log('no valid');
      this.payment.markAllAsTouched();
      this.formAddress.markAllAsTouched();
      this.errorAlert = true;
      setTimeout(() => {
        this.errorAlert = false;
      }, 3000);
    }
  }
}
