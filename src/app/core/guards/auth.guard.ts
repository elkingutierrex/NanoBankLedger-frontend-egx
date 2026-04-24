import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

// Basic structural skeleton check to block completely fake tokens locally
function isStructurallyValidJwt(token: string | null): boolean {
  if (!token) return false;
  const parts = token.split('.');
  return parts.length === 3;
}

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) return true;

  const rawToken = localStorage.getItem('token');
  if (rawToken && isStructurallyValidJwt(rawToken)) {
    return true; // We let interceptor handle actual validity vs server
  }

  // Force strict block if spoofed or empty
  router.navigate(['/login']);
  return false;
};

export const publicGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  const rawToken = localStorage.getItem('token');
  if (authService.isAuthenticated() || isStructurallyValidJwt(rawToken)) {
    router.navigate(['/dashboard']);
    return false;
  }

  return true;
};
