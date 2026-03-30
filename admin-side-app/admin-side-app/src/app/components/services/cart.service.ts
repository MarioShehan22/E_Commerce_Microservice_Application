import { Injectable }           from '@angular/core';
import { HttpClient,
  HttpHeaders }          from '@angular/common/http';
import { Observable }           from 'rxjs';
import { environment }          from '../../../environments/environment.development';
import { CookieManagerService } from './cookie-manager.service';

@Injectable({ providedIn: 'root' })
export class CartService {

  private baseUrl = environment.baseUrl;

  constructor(
    private http: HttpClient,
    private cookieManager: CookieManagerService
  ) {}

  // ✅ Use cookie token — consistent with CookieManagerService
  private getHeaders(): HttpHeaders {
    const token = this.cookieManager.getToken();
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  // ✅ FIX: broken template literal
  loadData(page: number, size: number): Observable<any> {
    return this.http.get(
      `${this.baseUrl}cart/find-all?page=${page}&size=${size}`,
      { headers: this.getHeaders() }
    );
  }

  saveCart(data: any): Observable<any> {
    return this.http.post(
      `${this.baseUrl}cart/save`,
      data,
      { headers: this.getHeaders() }
    );
  }

  updateCart(id: string, data: any): Observable<any> {
    return this.http.put(
      `${this.baseUrl}cart/update/${id}`,
      data,
      { headers: this.getHeaders() }
    );
  }

  deleteCart(id: string): Observable<any> {
    return this.http.delete(
      `${this.baseUrl}cart/delete/${id}`,
      { headers: this.getHeaders() }
    );
  }
}
