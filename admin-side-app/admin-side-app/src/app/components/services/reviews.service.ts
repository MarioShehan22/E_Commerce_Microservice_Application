import { Injectable }           from '@angular/core';
import { HttpClient,
  HttpHeaders }          from '@angular/common/http';
import { Observable }           from 'rxjs';
import { environment }          from '../../../environments/environment.development';
import { CookieManagerService } from './cookie-manager.service';

@Injectable({ providedIn: 'root' })
export class ReviewsService {

  private baseUrl = environment.baseUrl;

  constructor(
    private http: HttpClient,
    private cookieManager: CookieManagerService  // ✅ added
  ) {}

  // ✅ FIX: added auth headers
  private getHeaders(): HttpHeaders {
    const token = this.cookieManager.getToken();
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  // ✅ FIX: use template literal, add headers
  loadData(page: number, size: number): Observable<any> {
    return this.http.get(
      `${this.baseUrl}reviews/find-all?page=${page}&size=${size}`,
      { headers: this.getHeaders() }
    );
  }

  // ✅ Added missing methods
  saveReview(data: any): Observable<any> {
    return this.http.post(
      `${this.baseUrl}reviews/save`,
      data,
      { headers: this.getHeaders() }
    );
  }

  updateReview(id: string, data: any): Observable<any> {
    return this.http.put(
      `${this.baseUrl}reviews/update/${id}`,
      data,
      { headers: this.getHeaders() }
    );
  }

  deleteReview(id: string): Observable<any> {
    return this.http.delete(
      `${this.baseUrl}reviews/delete/${id}`,
      { headers: this.getHeaders() }
    );
  }
}
