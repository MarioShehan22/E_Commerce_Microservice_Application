import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-product-view-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './product-view-card.component.html',
  styleUrls: ['./product-view-card.component.scss']
})

export class ProductViewCardComponent {
  @Input() product!: {
    id: number;
    name: string;
    price: number;
    image: string;
    discount: number;
    rating: number;
  };

  calculateOriginalPrice(price: number, discount: number): number {
    return Math.round(price / ((100 - discount) / 100));
  }
}
