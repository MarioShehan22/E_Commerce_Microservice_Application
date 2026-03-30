import { Injectable }           from '@angular/core';
import { HttpClient,
  HttpHeaders }          from '@angular/common/http';
import { Observable }           from 'rxjs';
import { environment }          from '../../../environments/environment.development';
import { CookieManagerService } from './cookie-manager.service';

@Injectable({ providedIn: 'root' })
export class UserService {

  private baseUrl = environment.baseUrl;

  constructor(
    private http: HttpClient,
    private cookieManager: CookieManagerService
  ) {}

  // ✅ Add missing auth headers
  private getHeaders(): HttpHeaders {
    const token = this.cookieManager.getToken();
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  findUser(id: string): Observable<any> {
    return this.http.get(
      `${this.baseUrl}users/${id}`,
      { headers: this.getHeaders() }   // ✅ was missing
    );
  }

  findAllUsers(page: number, size: number, searchText: string = ''): Observable<any> {
    return this.http.get(
      `${this.baseUrl}users/find-all?page=${page}&size=${size}&searchText=${searchText}`,
      { headers: this.getHeaders() }
    );
  }

  updateUser(id: string, data: any): Observable<any> {
    return this.http.put(
      `${this.baseUrl}users/update/${id}`,
      data,
      { headers: this.getHeaders() }
    );
  }

  updateStatus(id: string, status: boolean): Observable<any> {
    return this.http.put(
      `${this.baseUrl}users/update-status/${id}`,
      { status },
      { headers: this.getHeaders() }
    );
  }

  deleteUser(id: string): Observable<any> {
    return this.http.delete(
      `${this.baseUrl}users/delete/${id}`,
      { headers: this.getHeaders() }
    );
  }
}
