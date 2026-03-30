import { Injectable }           from '@angular/core';
import { HttpClient,
  HttpHeaders }          from '@angular/common/http';
import { Observable }           from 'rxjs';
import { environment }          from '../../../environments/environment.development';
import { CookieManagerService } from './cookie-manager.service';

@Injectable({ providedIn: 'root' })
export class CustomersService {

  private baseUrl = environment.baseUrl;

  constructor(
    private http: HttpClient,
    private cookieManager: CookieManagerService
  ) {}

  private getHeaders(): HttpHeaders {
    const token = this.cookieManager.getToken();
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  // ✅ FIX: added 'users/' prefix
  findCustomers(page: number, size: number, searchText: string = ''): Observable<any> {
    return this.http.get(
      `${this.baseUrl}users/find-all?page=${page}&size=${size}&searchText=${searchText}`,
      { headers: this.getHeaders() }
    );
  }

  // ✅ FIX: added 'users/' prefix
  updateStatus(userId: string, status: boolean): Observable<any> {
    return this.http.put(
      `${this.baseUrl}users/update-status/${userId}`,
      { status },
      { headers: this.getHeaders() }
    );
  }

  // ✅ Added missing methods
  findCustomerById(userId: string): Observable<any> {
    return this.http.get(
      `${this.baseUrl}users/${userId}`,
      { headers: this.getHeaders() }
    );
  }

  deleteCustomer(userId: string): Observable<any> {
    return this.http.delete(
      `${this.baseUrl}users/delete/${userId}`,
      { headers: this.getHeaders() }
    );
  }
}
