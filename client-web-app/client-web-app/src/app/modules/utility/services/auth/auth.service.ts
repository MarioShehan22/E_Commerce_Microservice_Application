import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable, tap} from "rxjs";
import {CookieManagerService} from "../cookie/cookie-manager.service";
import {Router} from "@angular/router";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loginUrl    = 'http://localhost:8001/api/v1/users/login';
  private registerUrl = 'http://localhost:8001/api/v1/users/create';

  constructor(
    private http: HttpClient,
    private router: Router,
    private cookieManager: CookieManagerService  // ✅ inject cookie manager
  ) {}

  login(email: string, password: string): Observable<any> {
    return this.http.post<any>(this.loginUrl, { email, password })
      .pipe(
        tap(response => {
          console.log('Login response:', response);

          const token = response?.access_token
            || response?.token
            || response?.data?.access_token;

          if (token) {
            // ✅ Save to cookies — consistent across all services
            this.cookieManager.createToken(token);
            this.cookieManager.createRefreshToken(
              response?.refresh_token || ''
            );

            const decoded = this.decodeToken(token);
            this.cookieManager.saveUserInfo({
              userId:   decoded?.user_id           || decoded?.sub,
              username: decoded?.preferred_username || email,
              email:    decoded?.email              || email,
              name:     decoded?.name               || '',
              role:     this.extractRole(decoded)
            });
          }
        })
      );
  }

  register(data: any): Observable<any> {
    return this.http.post<any>(this.registerUrl, data);
  }

  logout(): void {
    this.cookieManager.clearAll(); // ✅ clears all cookies
    this.router.navigate(['/auth/login']);
  }

  isLoggedIn(): boolean {
    const token = this.cookieManager.getToken();
    if (!token) return false;

    try {
      const decoded   = this.decodeToken(token);
      const isExpired = Date.now() > decoded?.exp * 1000;
      if (isExpired) {
        this.logout();
        return false;
      }
      return true;
    } catch {
      return false;
    }
  }

  getCurrentUser(): any {
    return this.cookieManager.getUserInfo();
  }

  getToken(): string {
    return this.cookieManager.getToken();
  }

  getRole(): string {
    return this.getCurrentUser()?.role || 'ROLE_USER';
  }

  isAdmin(): boolean {
    return this.getRole() === 'ROLE_ADMIN';
  }

  decodeToken(token: string): any {
    try {
      const base64  = token.split('.')[1];
      const decoded = atob(base64.replace(/-/g, '+').replace(/_/g, '/'));
      return JSON.parse(decoded);
    } catch {
      return {};
    }
  }

  private extractRole(decoded: any): string {
    const roles = decoded?.realm_access?.roles || [];
    if (roles.includes('ROLE_ADMIN')) return 'ROLE_ADMIN';
    if (roles.includes('ROLE_USER'))  return 'ROLE_USER';
    return 'ROLE_USER';
  }
}
