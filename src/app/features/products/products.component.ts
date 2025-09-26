import { Component, inject, OnInit } from '@angular/core';
import { ProductsService } from '../../core/services/Product/products.service';
import { Products } from '../../core/models/products.interface';
import { NgxPaginationModule } from 'ngx-pagination';

import { CardComponent } from '../../shared/components/card/card.component';
import { SearchPipe } from '../../core/pipes/search-pipe';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  imports: [CardComponent, NgxPaginationModule, SearchPipe, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent implements OnInit {
  private readonly productDetailService = inject(ProductsService);
  text: string = '';
  pageSize!: number;
  p!: number;
  total!: number;

  allProduct: Products[] = [];
  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(numPage: number = 1): void {
    this.productDetailService.getAllProduct(numPage).subscribe({
      next: (res) => {
        this.pageSize = res.metadata.limit;
        this.p = res.metadata.currentPage;
        this.total = res.results;

        this.allProduct = res.data;
      },
    });
  }
}
