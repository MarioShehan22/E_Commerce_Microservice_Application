// src/app/pages/product-view-page/product-view-page.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../../modules/utility/services/products/products.service';
import { Product } from '../../../modules/models/product';
import { NgIf, NgForOf, NgOptimizedImage } from '@angular/common';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-product-view-page',
  standalone: true,
  imports: [NgIf, NgForOf, NgOptimizedImage, MatButton],
  templateUrl: './product-view-page.component.html',
  styleUrls: ['./product-view-page.component.scss']
})
export class ProductViewPageComponent implements OnInit {
  product: Product | null = null;
  loading = true;
  selectedImage!: string;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductsService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) this.loadProduct(id);
    });
  }

  private loadProduct(id: string) {
    this.productService.getProductById(id).subscribe({
      next: (res) => {
        this.product = res;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }
  selectImage(img: string) {
    this.selectedImage = img;
  }
}
