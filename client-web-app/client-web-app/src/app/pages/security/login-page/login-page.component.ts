import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../modules/utility/services/auth/auth.service';
import { CookieManagerService } from '../../../modules/utility/services/cookie/cookie-manager.service';
import {FormsModule} from "@angular/forms";
import {NgIf} from "@angular/common";

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [RouterLink, FormsModule, NgIf],
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss']
})
export class LoginPageComponent implements OnInit {
  email = '';
  password = '';
  loading = false;
  error = '';

  constructor(
    private authService: AuthService,
    private cookieService: CookieManagerService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (this.cookieService.isTokenExists()) {
      this.router.navigateByUrl('/home'); // redirect if already logged in
    }
  }

  login() {
    if (!this.email || !this.password) {
      this.error = 'Please enter email and password';
      return;
    }

    this.loading = true;
    this.error = '';

    this.authService.login(this.email, this.password).subscribe({
      next: (res: any) => {
        // Store JWT
        this.cookieService.createToken(res.data.access_token);

        // Redirect to home
        this.router.navigateByUrl('/home');
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = err.error?.message || 'Login failed';
        this.loading = false;
      }
    });
  }
}
