import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private apiUrl = 'http://localhost:5000';

  isLoggedIn = signal<boolean>(false);

  constructor() {
    const logged = localStorage.getItem('isLoggedIn');
    if (logged === 'true') {
      this.isLoggedIn.set(true);
    }
  }

  login(username: string, password: string) {
    return this.http.post(`${this.apiUrl}/login`, { username, password });
  }

  setLoggedIn() {
    this.isLoggedIn.set(true);
    localStorage.setItem('isLoggedIn', 'true');
  }

  logout() {
    this.isLoggedIn.set(false);
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['/login']);
  }
}
