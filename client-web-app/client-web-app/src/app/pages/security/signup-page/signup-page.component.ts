import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../modules/utility/services/auth/auth.service';

@Component({
  selector: 'app-signup-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './signup-page.component.html',
  styleUrls: ['./signup-page.component.scss']
})
export class SignupPageComponent {
  name = '';
  email = '';
  password = '';
  loading = false;
  error = '';
  success = '';

  constructor(private authService: AuthService, private router: Router) {}

  signup() {
    this.loading = true;
    this.error = '';
    this.success = '';

    this.authService.register({ name: this.name, email: this.email, password: this.password })
      .subscribe({
        next: () => {
          this.success = 'Account created successfully!';
          this.router.navigateByUrl('/login');
          this.loading = false;
        },
        error: (err) => {
          this.error = err.error?.message || 'Signup failed';
          this.loading = false;
        }
      });
  }
}
