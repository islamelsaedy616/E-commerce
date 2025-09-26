import { Component, inject, Input, PLATFORM_ID } from '@angular/core';
import { FlowbiteService } from '../../../core/services/flowbite.service';
import { initFlowbite } from 'flowbite';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/auth/services/auth.service';
import { CartService } from '../../../features/cart/services/cart.service';
import { CookieService } from 'ngx-cookie-service';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  private readonly authService = inject(AuthService);
  private readonly cartService = inject(CartService);
  private readonly cookieService = inject(CookieService);
  private readonly id = inject(PLATFORM_ID);

  constructor(private flowbiteService: FlowbiteService) {}
  count!: number;

  @Input({ required: true }) isLogin!: boolean;

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });

    if (this.cookieService.get('token')) {
      this.getCountCart();
    }
  }

  getCountCart(): void {
    this.cartService.count.subscribe({
      next: (value) => {
        this.count = value;
      },
    });

    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        this.cartService.count.next(res.numOfCartItems);
      },
    });
  }

  signOut(): void {
    this.authService.signOut();
  }
}
