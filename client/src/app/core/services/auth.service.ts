import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface LoginResponse {
  token: string;
  username: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private api: ApiService, private router: Router) {}

  login(data: { username: string; password: string }): Observable<LoginResponse> {
    return this.api.post<LoginResponse>('auth/login', data);
  }

  saveSession(res: LoginResponse): void {
    localStorage.setItem('token', res.token);
    localStorage.setItem('username', res.username);
    localStorage.setItem('role', res.role);
  }

  get token(): string | null {
    return localStorage.getItem('token');
  }

  get username(): string {
    return localStorage.getItem('username') ?? '';
  }

  isLoggedIn(): boolean {
    if (!this.token) return false;
    try {
      const part = this.token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(atob(part)).exp * 1000 > Date.now();
    } catch {
      return false;
    }
  }

  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
