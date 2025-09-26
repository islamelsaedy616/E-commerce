import { Component, inject, OnInit } from '@angular/core';
import { CardComponent } from '../../../../shared/components/card/card.component';
import { ProductsService } from '../../../../core/services/Product/products.service';
import { Products } from '../../../../core/models/products.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-popular-products',
  imports: [CardComponent, RouterLink],
  templateUrl: './popular-products.component.html',
  styleUrl: './popular-products.component.css',
})
export class PopularProductsComponent {
  private readonly productsService = inject(ProductsService);

  productsData: Products[] = [];

  ngOnInit(): void {
    this.getProduct();
  }

  getProduct(): void {
    this.productsService.getAllProduct().subscribe({
      next: (res) => {
        this.productsData = res.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
