import { Injectable }    from '@angular/core';
import { CookieService } from 'ngx-cookie-service';

@Injectable({ providedIn: 'root' })
export class CookieManagerService {

  private readonly TOKEN_KEY         = 'my-token';
  private readonly REFRESH_TOKEN_KEY = 'my-refresh-token';
  private readonly USER_INFO_KEY     = 'my-user-info';

  constructor(private cookieService: CookieService) {}

  // ✅ Access token
  createToken(value: string): void {
    this.cookieService.set(this.TOKEN_KEY, value, 30, '/');
  }

  getToken(): string {
    return this.isTokenExists()
      ? this.cookieService.get(this.TOKEN_KEY)
      : '';
  }

  isTokenExists(): boolean {
    return this.cookieService.check(this.TOKEN_KEY);
  }

  removeToken(): void {
    if (this.isTokenExists()) {
      this.cookieService.delete(this.TOKEN_KEY, '/');
    }
  }

  // ✅ Refresh token
  createRefreshToken(value: string): void {
    this.cookieService.set(this.REFRESH_TOKEN_KEY, value, 30, '/');
  }

  getRefreshToken(): string {
    return this.cookieService.check(this.REFRESH_TOKEN_KEY)
      ? this.cookieService.get(this.REFRESH_TOKEN_KEY)
      : '';
  }

  // ✅ User info
  saveUserInfo(user: any): void {
    this.cookieService.set(
      this.USER_INFO_KEY,
      JSON.stringify(user),
      30,
      '/'
    );
  }

  getUserInfo(): any {
    const data = this.cookieService.check(this.USER_INFO_KEY)
      ? this.cookieService.get(this.USER_INFO_KEY)
      : null;

    try {
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }

  // ✅ Clear everything on logout
  clearAll(): void {
    this.cookieService.delete(this.TOKEN_KEY,         '/');
    this.cookieService.delete(this.REFRESH_TOKEN_KEY, '/');
    this.cookieService.delete(this.USER_INFO_KEY,     '/');
  }
}
