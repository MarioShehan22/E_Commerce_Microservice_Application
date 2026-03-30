import { Component, OnInit } from '@angular/core';
import { RouterLink,
  RouterLinkActive }  from '@angular/router';
import { NgIf }              from '@angular/common';
import { AuthService }       from '../../services/auth.service';

@Component({
  selector: 'app-dashboard-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgIf],
  templateUrl: './dashboard-nav.component.html',
  styleUrl: './dashboard-nav.component.scss'
})
export class DashboardNavComponent implements OnInit {

  isAdmin:  boolean = false;
  userName: string  = '';

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.isAdmin  = this.authService.isAdmin();
    const user    = this.authService.getCurrentUser();
    this.userName = user?.name || user?.username || 'User';
  }

  logout(): void {
    this.authService.logout();
  }
}
