import { Component, inject, Input } from '@angular/core';
import { Products } from '../../../core/models/products.interface';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../features/cart/services/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  private readonly cartService = inject(CartService);
  private readonly toastrService = inject(ToastrService);
  @Input({ required: true }) product: Products = {} as Products;

  addProductItemToCart(productId: string | null): void {
    this.cartService.addProductToCart(productId).subscribe({
      next: (res) => {
        console.log(res);
        this.cartService.count.next(res.numOfCartItems);
        this.toastrService.success(
          'This product is now in your cart.',
          'Fresh Cart'
        );
        if (res.status === 'success') {
        }
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
