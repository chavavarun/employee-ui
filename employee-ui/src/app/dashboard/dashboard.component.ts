import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../core/services/auth.service';
import { HeaderComponent } from '../shared/header/header.component';

@Component({
  standalone: true,
  imports: [CommonModule, HeaderComponent],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {

  user: any;
  employees: any[] = [];

  constructor(private auth: AuthService) {}

  ngOnInit() {
    this.user = this.auth.getCurrentUser();

    const all = JSON.parse(localStorage.getItem('users') || '[]');

    if (this.user?.role === 'ADMIN') {
      this.employees = all;
    } else {
      this.employees = all.filter((u: any) => u.email === this.user?.email);
    }
  }

  delete(id: number) {
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    users = users.filter((u: any) => u.id !== id);
    localStorage.setItem('users', JSON.stringify(users));
    location.reload();
  }
  
}