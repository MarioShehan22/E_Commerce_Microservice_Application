import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import { CartService } from '../../modules/utility/services/cart/cart-service';
import {MatIcon} from "@angular/material/icon";
import {CookieManagerService} from "../../modules/utility/services/cookie/cookie-manager.service";
import {NgIf} from "@angular/common";

@Component({
  selector: 'app-main-header',
  standalone: true,
  imports: [RouterLink, MatIcon, NgIf],
  templateUrl: './main-header.component.html',
  styleUrl: './main-header.component.scss'
})
export class MainHeaderComponent {

  cartCount = 0;
  isLoggedIn = false;
  constructor(private cartService: CartService,private cookieService: CookieManagerService, private router: Router) {
    this.cartService.cart$.subscribe(cart => {
      this.cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
    });
  }
  logout() {
    this.cookieService.removeToken();
    this.isLoggedIn = false;
    this.router.navigateByUrl('/login');
  }
}
