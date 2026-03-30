import { Component, OnInit } from '@angular/core';
import { ProductViewCardComponent } from '../../../share/cards/product-view-card/product-view-card.component';
import { ProductsService } from '../../../modules/utility/services/products/products.service';
import { NgForOf, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../../modules/models/product';

@Component({
  selector: 'app-product-page',
  standalone: true,
  imports: [
    ProductViewCardComponent,
    NgForOf,
    NgIf,
    FormsModule   // ✅ REQUIRED for ngModel
  ],
  templateUrl: './product-page.component.html',
  styleUrls: ['./product-page.component.scss']
})
export class ProductPageComponent implements OnInit {

  page = 0;
  size = 10;
  searchText = '';

  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: any[] = [];
  loading = true;

  // Filters
  selectedCategory = 'all';
  priceMin: number | null = null;
  priceMax: number | null = null;
  inStockOnly = false;
  searchQuery = '';
  sortBy = 'default';
  viewMode: 'grid' | 'list' = 'grid';

  constructor(private productService: ProductsService) {}

  ngOnInit(): void {
    this.loadAllProducts();
  }

  loadAllProducts() {
    this.productService.loadProducts(this.page, this.size, this.searchText).subscribe({
      next: (response) => {
        this.products = response?.dataList || [];

        // ✅ Extract unique categories
        const seen = new Set();
        this.categories = this.products
          .map((p: any) => p.productCategory)
          .filter((cat: any) => cat && !seen.has(cat._id) && seen.add(cat._id));

        this.applyFilters();
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.products = [];
        this.filteredProducts = [];
        this.loading = false;
      }
    });
  }

  // Category
  setCategory(id: string) {
    this.selectedCategory = id;
    this.applyFilters();
  }

  getCategoryName(id: string): string {
    return this.categories.find(c => c._id === id)?.name || id;
  }

  // ✅ MAIN FILTER LOGIC
  applyFilters() {
    let result = [...this.products];

    // // Category
    // if (this.selectedCategory !== 'all') {
    //   result = result.filter(p => p.productCategory?._id === this.selectedCategory);
    // }

    // Stock
    if (this.inStockOnly) {
      result = result.filter(p => p.qty > 0);
    }

    // Price (FIXED null issue)
    if (this.priceMin != null) {
      result = result.filter(p => p.unitprice >= this.priceMin!);
    }

    if (this.priceMax != null) {
      result = result.filter(p => p.unitprice <= this.priceMax!);
    }

    // Search
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(p =>
        p.description?.toLowerCase().includes(q)
      );
    }

    // Sorting
    switch (this.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.unitprice - b.unitprice);
        break;

      case 'price-desc':
        result.sort((a, b) => b.unitprice - a.unitprice);
        break;

      case 'name-asc':
        result.sort((a, b) => a.description.localeCompare(b.description));
        break;

      case 'qty-desc':
        result.sort((a, b) => b.qty - a.qty);
        break;

      case 'newest':
        result.sort((a, b) =>
          new Date((b as any).createdAt || 0).getTime() -
          new Date((a as any).createdAt || 0).getTime()
        );
        break;
    }

    this.filteredProducts = result;
  }

  clearFilters() {
    this.selectedCategory = 'all';
    this.priceMin = null;
    this.priceMax = null;
    this.inStockOnly = false;
    this.searchQuery = '';
    this.sortBy = 'default';

    this.applyFilters();
  }
}
