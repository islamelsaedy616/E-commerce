import { Component } from '@angular/core';
import { PopularProductsComponent } from "./components/popular-products/popular-products.component";
import { PopularCategoriesComponent } from "./components/popular-categories/popular-categories.component";
import { MainSliderComponent } from "./components/main-slider/main-slider.component";
import { FeaturesSectionComponent } from "./components/features-section/features-section.component";

@Component({
  selector: 'app-home',
  imports: [PopularProductsComponent, PopularCategoriesComponent, MainSliderComponent, FeaturesSectionComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
