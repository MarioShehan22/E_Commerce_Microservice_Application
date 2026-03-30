import { Component, OnInit } from '@angular/core';
import { Router,
  RouterOutlet,
  RouterLink,
  RouterLinkActive }          from '@angular/router';
import { NgIf }                      from '@angular/common';
import { DashboardHeaderComponent }  from '../../share/dashboard-header/dashboard-header.component';
import { DashboardNavComponent }     from '../../share/dashboard-nav/dashboard-nav.component';
import { DashboardFooterComponent }  from '../../share/dashboard-footer/dashboard-footer.component';
import { AuthService }               from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    // ✅ Only import what's used in template
    DashboardHeaderComponent,
    DashboardNavComponent,
    DashboardFooterComponent,
    RouterOutlet,    // ✅ for <router-outlet>
    RouterLink,      // ✅ for routerLink directives
    RouterLinkActive,// ✅ for routerLinkActive directives
    NgIf             // ✅ for *ngIf in template
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {

  isAdmin:  boolean = false;
  userName: string  = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // ✅ Redirect if not logged in
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/auth/login']);
      return;
    }

    // ✅ Load user info
    const user   = this.authService.getCurrentUser();
    this.isAdmin = this.authService.isAdmin();
    this.userName = user?.name || user?.username || 'User';
  }

  logout(): void {
    this.authService.logout();
  }
}
