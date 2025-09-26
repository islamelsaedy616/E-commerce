import { Component, inject, OnInit } from '@angular/core';
import { AllOrdersService } from './services/all-orders.service';
import { AuthService } from '../../core/auth/services/auth.service';
import { JwtPayload } from 'jwt-decode';
import { Orders } from './models/orders.interface';

@Component({
  selector: 'app-all-orders',
  imports: [],
  templateUrl: './all-orders.component.html',
  styleUrl: './all-orders.component.css',
})
export class AllOrdersComponent implements OnInit {
  private readonly allOrdersService = inject(AllOrdersService);
  private readonly authService = inject(AuthService);
  allOrders: Orders[] = [];
  token!: any;
  ngOnInit(): void {
    this.getToken();
    this.getOrders();
  }

  getToken(): void {
    this.token = this.authService.decodeToken();
  }

  getOrders(): void {
    this.allOrdersService.getAllOrders(this.token.id).subscribe({
      next: (res) => {
        console.log(res);
        this.allOrders = res;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
