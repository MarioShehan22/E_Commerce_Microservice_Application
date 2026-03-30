import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CookieManagerService } from '../cookie/cookie-manager.service';
import { Observable } from 'rxjs';
import {environment} from "../../../../../environments/environment.development";

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient, private cookieService: CookieManagerService) {}

  loadProducts(page: number, size: number, searchText: string): Observable<any> {
    const token = this.cookieService.getToken(); // get JWT
    const headers = token ? new HttpHeaders().set('Authorization', `Bearer ${token}`) : undefined;

    return this.http.get(`${this.baseUrl}products/find-all?page=${page}&size=${size}&search=${searchText}`, { headers });
  }

  getProductById(id: String): Observable<any> {
    const token = this.cookieService.getToken();
    const headers = token ? new HttpHeaders().set('Authorization', `Bearer ${token}`) : undefined;

    return this.http.get(`${this.baseUrl}products/find-by-id/${id}`, { headers });
  }
}
