import { Component } from '@angular/core';
import {DashboardHeaderComponent} from "../../share/dashboard-header/dashboard-header.component";
import {DashboardNavComponent} from "../../share/dashboard-nav/dashboard-nav.component";
import {DashboardFooterComponent} from "../../share/dashboard-footer/dashboard-footer.component";
import {RouterOutlet} from "@angular/router";
import {CartDefaultComponent} from "./inner-items/cart/cart-default/cart-default.component";
import {CustomerDefaultComponent} from "./inner-items/customer/customer-default/customer-default.component";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    DashboardHeaderComponent,
    DashboardNavComponent,
    DashboardFooterComponent,
    RouterOutlet,
    CartDefaultComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

}
