import { Component, OnInit } from '@angular/core';
import { MainSliderComponent } from './inner-items/main-slider/main-slider.component';
import { ProductViewCardComponent } from '../../../share/cards/product-view-card/product-view-card.component';
import {NgForOf, NgIf} from '@angular/common';
import { ProductsService } from '../../../modules/utility/services/products/products.service';
import { Product } from '../../../modules/models/product';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    MainSliderComponent,
    ProductViewCardComponent,
    NgForOf,
    NgIf
  ],
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss']
})
export class HomePageComponent implements OnInit {
  page = 0;
  size = 10;
  searchText = '';
  products: Product[] = [];
  loading = true;

  constructor(private productService: ProductsService) {}

  ngOnInit(): void {
    this.loadProducts(this.page, this.size, this.searchText);
  }

  private loadProducts(page: number, size: number, searchText: string) {
    this.productService.loadProducts(page, size, searchText).subscribe({
      next: (response) => {
        this.products = response?.dataList || [];
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.products = [];
        this.loading = false;
      }
    });
  }
}
