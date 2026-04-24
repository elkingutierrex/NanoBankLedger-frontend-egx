import { Injectable, computed, signal } from '@angular/core';
import { AuthRepository } from '../../data/repositories/auth.repository';
import { LoginRequest, User } from '../models/user.model';
import { tap } from 'rxjs/operators';
import { lastValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Manejo de estado de autenticación usando Signals nativas
  private _user = signal<User | null>(null);
  private _isLoading = signal<boolean>(false);

  // Computados
  public user = this._user.asReadonly();
  public isAuthenticated = computed(() => !!this._user());
  public isLoading = this._isLoading.asReadonly();

  constructor(private authRepository: AuthRepository) {
    this.checkInitialSession();
  }

  private checkInitialSession() {
    const token = localStorage.getItem('token');
    if (token) {
      // Intentar validar la sesión (idealmente un endpoint "me" en backend)
      this.authRepository.me().subscribe({
        next: (resp) => this._user.set(resp.user),
        error: () => this.logout() // Si el token es inválido, cerramos sesión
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

  logout() {
    this.authRepository.logout().subscribe({
      next: () => {
        localStorage.removeItem('token');
        this._user.set(null);
      }
    });
  }
}
