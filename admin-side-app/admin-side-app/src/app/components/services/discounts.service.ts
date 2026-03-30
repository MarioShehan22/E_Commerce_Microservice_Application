import { Injectable }           from '@angular/core';
import { HttpClient,
  HttpHeaders }          from '@angular/common/http';
import { Observable }           from 'rxjs';
import { environment }          from '../../../environments/environment.development';
import { CookieManagerService } from './cookie-manager.service';

@Injectable({ providedIn: 'root' })
export class DiscountsService {

  private baseUrl = environment.baseUrl;

  constructor(
    private http: HttpClient,
    private cookieManager: CookieManagerService
  ) {}

  private getHeaders(): HttpHeaders {
    const token = this.cookieManager.getToken();
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  // ✅ FIX: added 'discounts/' prefix
  loadDiscounts(page: number, size: number): Observable<any> {
    return this.http.get(
      `${this.baseUrl}discounts/find-all?page=${page}&size=${size}`,
      { headers: this.getHeaders() }
    );
  }

  // ✅ FIX: added 'discounts/' prefix
  saveDiscount(data: any): Observable<any> {
    return this.http.post(
      `${this.baseUrl}discounts/create`,
      data,
      { headers: this.getHeaders() }
    );
  }

  // ✅ FIX: added 'discounts/' prefix
  updateDiscount(id: string, data: any): Observable<any> {
    return this.http.put(
      `${this.baseUrl}discounts/update/${id}`,
      data,
      { headers: this.getHeaders() }
    );
  }

  // ✅ FIX: added 'discounts/' prefix
  deleteDiscount(id: string): Observable<any> {
    return this.http.delete(
      `${this.baseUrl}discounts/delete/${id}`,
      { headers: this.getHeaders() }
    );
  }

  // ✅ Added missing find by ID
  findDiscountById(id: string): Observable<any> {
    return this.http.get(
      `${this.baseUrl}discounts/find-by-id/${id}`,
      { headers: this.getHeaders() }
    );
  }
}
