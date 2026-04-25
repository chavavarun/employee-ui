import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
  <nav class="navbar navbar-dark bg-dark px-3">
    <span class="navbar-brand">Dashboard</span>

    <div class="text-white">
      {{ user?.name }} |
      <button class="btn btn-danger btn-sm" (click)="logout()">Logout</button>
    </div>
  </nav>
  `
})
export class HeaderComponent implements OnInit {

  user: any;

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit() {
    this.user = this.auth.getCurrentUser();
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}