import { Observable } from 'rxjs';
import { AuthResponse, LoginRequest } from '../../core/models/user.model';

export abstract class AuthRepository {
  abstract login(request: LoginRequest): Observable<AuthResponse>;
  abstract logout(): Observable<void>;
  abstract me(): Observable<AuthResponse>;
}
