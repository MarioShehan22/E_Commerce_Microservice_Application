import { Component } from '@angular/core';
import {MainSliderComponent} from "./inner-items/main-slider/main-slider.component";
import {ProductViewCardComponent} from "../../../share/cards/product-view-card/product-view-card.component";
import {NgForOf} from "@angular/common";

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    MainSliderComponent,
    ProductViewCardComponent,
    NgForOf
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {
  products = [
    {
      id: 1,
      name: 'Nike Air MX Super 2500 - Red',
      price: 449,
      image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      discount: 39,
      rating: 5
    },
    {
      id: 2,
      name: 'Adidas Ultra Boost 2023 - White',
      price: 399,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFZZtw5IrAqYd01BuAe-eA5L3Xn1xgPffZCw&s',
      discount: 20,
      rating: 4
    },
    {
      id: 3,
      name: 'Puma RS-X Core - Blue',
      price: 299,
      image: 'https://rukminim2.flixcart.com/image/850/1000/xif0q/shoe/a/n/f/-original-imahfpu3gxhg5yrf.jpeg?q=90&crop=false',
      discount: 15,
      rating: 3
    },
    {
      id: 4,
      name: 'Reebok Classic Leather - Black',
      price: 349,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtmUtO_a1KyT859B44lpFGwPUJlBSGHNo8rg&s',
      discount: 25,
      rating: 4
    },
    {
      id: 5,
      name: 'New Balance 990v5 - Grey',
      price: 499,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_nPvjjk5YqTtCsSiB_Mf6Gb2Klqhv6-lTFg&s',
      discount: 30,
      rating: 5
    }
  ];
}
