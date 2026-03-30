import { Component, OnInit } from '@angular/core';
import { NgForOf, NgIf, DatePipe, CurrencyPipe } from '@angular/common';
import { OrderApiService } from '../../../modules/utility/services/order/order-api.service';

@Component({
  selector: 'app-orders-page',
  standalone: true,
  imports: [NgForOf, NgIf, DatePipe, CurrencyPipe],
  templateUrl: './orders-page.component.html',
  styleUrl: './orders-page.component.scss'
})
export class OrdersPageComponent implements OnInit {

  orders: any[] = [];
  loading = true;

  constructor(private orderService: OrderApiService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    this.loading = true;
    this.orderService.getOrders().subscribe({
      next: (res: any) => {
        this.orders = res.dataList || res;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  deleteOrder(id: number) {
    if (!confirm('Are you sure to delete this order?')) return;

    this.orderService.deleteOrder(id).subscribe(() => {
      this.orders = this.orders.filter(o => o.id !== id);
    });
  }
}
