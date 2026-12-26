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

  // Remember me keeps the session after the browser closes
  saveSession(res: LoginResponse, remember: boolean): void {
    this.clearSession();
    const store = remember ? localStorage : sessionStorage;
    store.setItem('token', res.token);
    store.setItem('username', res.username);
    store.setItem('role', res.role);
  }

  get token(): string | null {
    return this.read('token');
  }

  get username(): string {
    return this.read('username') ?? '';
  }

  private read(key: string): string | null {
    return sessionStorage.getItem(key) ?? localStorage.getItem(key);
  }

  private clearSession(): void {
    localStorage.clear();
    sessionStorage.clear();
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
    this.clearSession();
    this.router.navigate(['/login']);
  }
}
