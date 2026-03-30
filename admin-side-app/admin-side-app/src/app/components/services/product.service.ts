import { Injectable }           from '@angular/core';
import { HttpClient,
  HttpHeaders }          from '@angular/common/http';
import { Observable }           from 'rxjs';
import { environment }          from '../../../environments/environment.development';
import { CookieManagerService } from './cookie-manager.service';

@Injectable({ providedIn: 'root' })
export class ProductService {

  private baseUrl = environment.baseUrl;

  constructor(
    private http: HttpClient,
    private cookieManager: CookieManagerService
  ) {}

  private getHeaders(): HttpHeaders {
    const token = this.cookieManager.getToken();
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  // ✅ FIX: added 'products/' prefix
  loadData(page: number, size: number): Observable<any> {
    return this.http.get(
      `${this.baseUrl}products/find-all?page=${page}&size=${size}`,
      { headers: this.getHeaders() }
    );
  }

  // ✅ FIX: added 'products/' prefix
  saveProduct(data: any): Observable<any> {
    return this.http.post(
      `${this.baseUrl}products/save`,
      data,
      { headers: this.getHeaders() }
    );
  }

  // ✅ FIX: added 'products/' prefix
  updateProduct(id: string, data: any): Observable<any> {
    return this.http.put(
      `${this.baseUrl}products/update/${id}`,
      data,
      { headers: this.getHeaders() }
    );
  }

  // ✅ FIX: added 'products/' prefix
  deleteProduct(id: string): Observable<any> {
    return this.http.delete(
      `${this.baseUrl}products/delete/${id}`,
      { headers: this.getHeaders() }
    );
  }

  // ✅ Added missing find by ID
  findProductById(id: string): Observable<any> {
    return this.http.get(
      `${this.baseUrl}products/find-by-id/${id}`,
      { headers: this.getHeaders() }
    );
  }
}
