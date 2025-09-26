import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductDetailService } from './services/product-details.service';
import { Products } from '../../core/models/products.interface';
import { CartService } from '../cart/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { ProductsService } from '../../core/services/Product/products.service';
import { CardComponent } from '../../shared/components/card/card.component';
import { RelatedProductsPipe } from '../../core/pipes/related-products-pipe';

@Component({
  selector: 'app-product-details',
  imports: [CardComponent, RelatedProductsPipe],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly toastrService = inject(ToastrService);
  private readonly cartService = inject(CartService);
  private readonly productDetailService = inject(ProductDetailService);
  private readonly productsService = inject(ProductsService);

  productId: string | null = null;
  SpecificProduct: Products = {} as Products;
  RelatedProducts: Products[] = [];
  ProductsCategories!: string;

  ngOnInit(): void {
    this.getProductId();
  }

  getProductDetail(): void {
    this.productDetailService.getSpecificProduct(this.productId).subscribe({
      next: (res) => {
        this.SpecificProduct = res.data;
        this.ProductsCategories = res.data.category._id;
      },
    });
  }

  getProductId(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (urlParams) => {
        this.productId = urlParams.get('id');
        this.getProductDetail();
        this.getRelatedProducts();
      },
    });
  }

  addProductToCart(): void {
    this.cartService.addProductToCart(this.productId).subscribe({
      next: (res) => {
        console.log(res);
        this.cartService.count.next(res.numOfCartItems);
        this.toastrService.success(
          'This product is now in your cart.',
          'Fresh Cart'
        );
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  getRelatedProducts(): void {
    this.productsService.getAllProduct().subscribe({
      next: (res) => {
        console.log(res.data);
        this.RelatedProducts = res.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
