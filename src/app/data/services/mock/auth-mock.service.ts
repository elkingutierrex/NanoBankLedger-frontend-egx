import { Injectable } from '@angular/core';
import { Observable, delay, of, throwError } from 'rxjs';
import { AuthResponse, LoginRequest } from '../../../core/models/user.model';
import { AuthRepository } from '../../repositories/auth.repository';

@Injectable({
  providedIn: 'root'
})
export class AuthMockService extends AuthRepository {
  private validCreds = {
    email: 'test@nanobank.com',
    password: 'password123'
  };

  private mockUser = {
    id: 'u1',
    name: 'Elkin G.',
    email: 'test@nanobank.com',
    role: 'USER'
  };

  login(request: LoginRequest): Observable<AuthResponse> {
    if (request.email === this.validCreds.email && request.password === this.validCreds.password) {
      return of({
        token: 'mock.jwt.token',
        user: this.mockUser
      }).pipe(delay(800));
    }
    return throwError(() => new Error('Credenciales inválidas')).pipe(delay(800));
  }

  register(request: import('../../../core/models/user.model').RegisterRequest): Observable<AuthResponse> {
    return of({
      token: 'mock.jwt.token',
      user: {
        id: 'u2',
        name: request.name,
        email: request.email,
        role: 'USER'
      }
    }).pipe(delay(800));
  }

  logout(): Observable<void> {
    return of(undefined).pipe(delay(200));
  }

  me(): Observable<AuthResponse> {
    // Simulamos la obtención de perfil
    return of({
      token: 'mock.jwt.token',
      user: this.mockUser
    }).pipe(delay(500));
  }
}
