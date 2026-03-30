// src/app/share/cards/product-view-card/product-view-card.component.ts
import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../modules/utility/services/cart/cart-service';
import { CartApiService } from '../../../modules/utility/services/cart/cart-api.service';
import { Product } from '../../../modules/models/product';
import {NgClass} from "@angular/common";

@Component({
  selector: 'app-product-view-card',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, MatIconModule, RouterLink, NgClass],
  templateUrl: './product-view-card.component.html',
  styleUrls: ['./product-view-card.component.scss']
})
export class ProductViewCardComponent {
  @Input() product!: Product;

  constructor(
    private cartService: CartService,
    private cartApi: CartApiService
  ) {}

  calculateOriginalPrice(price: number, discount: number): number {
    return Math.round(price / ((100 - discount) / 100));
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
    this.cartApi.addToCart(product._id, 1).subscribe({
      next: () => console.log('Cart synced with backend'),
      error: (err) => console.error(err)
    });
  }
}
