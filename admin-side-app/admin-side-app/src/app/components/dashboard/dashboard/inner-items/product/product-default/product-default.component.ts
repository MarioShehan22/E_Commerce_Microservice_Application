import { Component } from '@angular/core';
import {DiscountsService} from "../../../../../services/discounts.service";
import {ProductService} from "../../../../../services/product.service";
import {MatDialog} from "@angular/material/dialog";
import {MatButton} from "@angular/material/button";
import {MatPaginator} from "@angular/material/paginator";
import {CommonModule, NgForOf} from "@angular/common";

@Component({
  selector: 'app-product-default',
  standalone: true,
  imports: [
    MatButton,
    MatPaginator,
    NgForOf
  ],
  templateUrl: './product-default.component.html',
  styleUrl: './product-default.component.scss'
})
export class ProductDefaultComponent {
  page: any = 0;
  size: any = 10;
  dataArray: any[] = [];
  count = 0;

  constructor(private dialog:MatDialog, private discountsService: DiscountsService, private productService:ProductService) {
  }

  ngAfterViewInit(): void {
  }

  ngOnInit(): void {
    this.loadData();
  }


  private loadData() {
    this.productService.loadData(this.page, this.size).subscribe(response => {
      console.log(response);
      this.dataArray = response?.dataList;
      this.count = response?.count;
    })
  }

  getServerData(pageData: any) {
    this.page = pageData.pageIndex;
    this.size = pageData.pageSize;
    this.loadData();
  }

  showProduct(id: any) {
    // need to implement the code
  }

  // setDiscount(_id: any) {
  //   this.dialog.open(NewDiscountModalComponent,{
  //     width:'500px',
  //     data:{id:_id},
  //     disableClose:true
  //   });
  // }
}
