import { Component, inject, OnInit } from '@angular/core';
import { CartService } from './services/cart.service';
import { Cart } from './models/cart.interface';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit {
  private readonly cartService = inject(CartService);
  private readonly toastrService = inject(ToastrService);
  idCart: string | null = null;

  allProducts: Cart = {} as Cart;

  ngOnInit(): void {
    this.allProductInCart();
  }

  allProductInCart(): void {
    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        this.allProducts = res.data;
        this.idCart = res.cartId;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  removeItem(id: string): void {
    this.cartService.removeSpecificCartItem(id).subscribe({
      next: (res) => {
        console.log(res);
        this.cartService.count.next(res.numOfCartItems);
        this.allProducts = res.data;
        this.toastrService.success('Product deleted successfully');
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  removeCart(): void {
    this.cartService.clearUserCart().subscribe({
      next: (res) => {
        console.log(res);
        this.cartService.count.next(res.numOfCartItems);
        this.toastrService.success('Cart cleared successfully');
        this.allProductInCart();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  updateCount(id: string, count: number): void {
    this.cartService.updateCartProductQuantity(id, count).subscribe({
      next: (res) => {
        console.log(res);
        this.allProducts = res.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
