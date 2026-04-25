import { Injectable } from '@angular/core';
import { User } from '../../shared/header/models/user.model';


@Injectable({ providedIn: 'root' })
export class AuthService {

  login(email: string, password: string): boolean {
    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      return true;
    }
    return false;
  }

  register(user: User) {
    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    user.id = Date.now();
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
  }

  getCurrentUser(): User | null {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
  }

  logout() {
    localStorage.removeItem('currentUser');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('currentUser');
  }
}