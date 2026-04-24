import { Observable } from 'rxjs';
import { AuthResponse, LoginRequest, RegisterRequest } from '../../core/models/user.model';

export abstract class AuthRepository {
  abstract login(request: LoginRequest): Observable<AuthResponse>;
  abstract register(request: RegisterRequest): Observable<AuthResponse>;
  abstract logout(): Observable<void>;
  abstract me(): Observable<AuthResponse>;
}
