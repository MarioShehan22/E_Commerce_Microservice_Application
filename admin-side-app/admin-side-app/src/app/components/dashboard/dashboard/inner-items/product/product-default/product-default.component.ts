import { Component, OnInit } from '@angular/core';
import { MatButton }         from '@angular/material/button';
import { MatPaginator }      from '@angular/material/paginator';
import { NgForOf, NgIf }     from '@angular/common';
import { MatDialog }         from '@angular/material/dialog';
import { ProductService }    from '../../../../../services/product.service';
import { DiscountsService }  from '../../../../../services/discounts.service';
import { NewProductModalComponent }  from '../../../modal/new-product-modal/new-product-modal.component';
import { NewDiscountModalComponent } from '../../../modal/new-discount-modal/new-discount-modal.component';

@Component({
  selector: 'app-product-default',
  standalone: true,
  imports: [MatButton, MatPaginator, NgForOf, NgIf],
  templateUrl: './product-default.component.html',
  styleUrl: './product-default.component.scss'
})
export class ProductDefaultComponent implements OnInit {

  page: number = 0;
  size: number = 10;
  dataArray: any[] = [];
  count: number = 0;

  constructor(
    private dialog: MatDialog,
    private productService: ProductService,
    private discountsService: DiscountsService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.productService.loadData(this.page, this.size).subscribe({
      next: (response) => {
        this.dataArray = response?.dataList || [];
        this.count     = response?.count || 0;
      },
      error: (err) => console.error('Failed to load products:', err)
    });
  }

  // ✅ Open Create Modal
  openCreateModal(): void {
    const dialogRef = this.dialog.open(NewProductModalComponent, {
      width: '600px',
      disableClose: true,
      data: { mode: 'create' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadData(); // ✅ refresh after save
    });
  }

  // ✅ Open Edit Modal
  openEditModal(product: any): void {
    const dialogRef = this.dialog.open(NewProductModalComponent, {
      width: '600px',
      disableClose: true,
      data: { mode: 'edit', product }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadData();
    });
  }

  // ✅ Open Discount Modal
  openDiscountModal(id: string): void {
    this.dialog.open(NewDiscountModalComponent, {
      width: '500px',
      disableClose: true,
      data: { id }
    });
  }

  // ✅ Delete Product
  deleteProduct(id: string): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          alert('Product deleted successfully');
          this.loadData();
        },
        error: (err) => console.error('Delete failed:', err)
      });
    }
  }

  getServerData(pageData: any): void {
    this.page = pageData.pageIndex;
    this.size = pageData.pageSize;
    this.loadData();
  }
}
