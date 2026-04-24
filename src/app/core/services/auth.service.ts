import { Injectable, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthRepository } from '../../data/repositories/auth.repository';
import { LoginRequest, User } from '../models/user.model';
import { tap } from 'rxjs/operators';
import { lastValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _user = signal<User | null>(null);
  private _isLoading = signal<boolean>(false);

  public user = this._user.asReadonly();
  public isAuthenticated = computed(() => !!this._user());
  public isLoading = this._isLoading.asReadonly();

  constructor(private authRepository: AuthRepository, private router: Router) {
    this.checkInitialSession();
  }

  private checkInitialSession() {
    const token = localStorage.getItem('token');
    if (token) {
      this.authRepository.me().subscribe({
        next: (resp) => this._user.set(resp.user),
        error: () => this.logout() // Auto logout invalid token
      });
    }
  }

  async login(credenciales: LoginRequest): Promise<void> {
    this._isLoading.set(true);
    try {
      const resp = await lastValueFrom(this.authRepository.login(credenciales));
      localStorage.setItem('token', resp.token);
      this._user.set(resp.user);
    } finally {
      this._isLoading.set(false);
    }
  }

  async register(credenciales: import('../models/user.model').RegisterRequest): Promise<void> {
    this._isLoading.set(true);
    try {
      const resp = await lastValueFrom(this.authRepository.register(credenciales));
      localStorage.setItem('token', resp.token);
      this._user.set(resp.user);
    } finally {
      this._isLoading.set(false);
    }
  }

  logout() {
    this.authRepository.logout().subscribe({
      next: () => {
        localStorage.removeItem('token');
        this._user.set(null);
        // Rule #2: On logout, immediately redirect to login.
        this.router.navigate(['/login']);
      },
      error: () => {
        // Fallback in case of server failure but we still want to clean local access
        localStorage.removeItem('token');
        this._user.set(null);
        this.router.navigate(['/login']);
      }
    });
  }
}
