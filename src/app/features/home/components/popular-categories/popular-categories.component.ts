import { log } from 'console';
import { CategoriesService } from './../../../../core/services/categories/categories.service';
import { Component, inject, OnInit } from '@angular/core';
import { Category } from '../../../../core/models/products.interface';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-popular-categories',
  imports: [CarouselModule],
  templateUrl: './popular-categories.component.html',
  styleUrl: './popular-categories.component.css',
})
export class PopularCategoriesComponent implements OnInit {
  private readonly categoriesService = inject(CategoriesService);
  categoriesList: Category[] = [];
  // // // // // //
  categoriesOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: true,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 2, // xs: موبايل صغير جداً
      },
      576: {
        items: 3, // sm: موبايل كبير
      },
      768: {
        items: 5, // md: تابلت
      },
      992: {
        items: 4, // lg: لابتوب
      },
      1200: {
        items: 7, // xl: شاشات كبيرة
      },
    },
    nav: false,
  };
  // // // // // //
  ngOnInit(): void {
    this.getCategoriesData();
  }
  getCategoriesData(): void {
    this.categoriesService.getAllCategories().subscribe({
      next: (res) => {
        this.categoriesList = res.data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
