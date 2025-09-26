import { Component, inject, OnInit } from '@angular/core';
import { BrandsService } from './services/brands.service';
import { Brand } from '../../core/models/products.interface';
import { SearchPipe } from '../../core/pipes/search-pipe';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-brands',
  imports: [SearchPipe, FormsModule, NgxPaginationModule],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css',
})
export class BrandsComponent implements OnInit {
  private readonly brandsService = inject(BrandsService);
  allBrands: Brand[] = [];

  pageSize!: number;
  p!: number;
  total!: number;

  text: string = '';

  ngOnInit(): void {
    this.getBrands(1);
  }

  getBrands(pageNum: number = 1): void {
    this.brandsService.getAllBrands(pageNum).subscribe({
      next: (res) => {
        console.log(res.data);
        this.allBrands = res.data;

        this.pageSize = res.metadata.limit;
        this.p = res.metadata.currentPage;
        this.total = res.results;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
