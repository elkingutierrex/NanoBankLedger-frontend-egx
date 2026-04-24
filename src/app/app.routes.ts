import { Routes } from '@angular/router';
import { authGuard, publicGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./presentation/features/auth/login/login.component').then(m => m.LoginComponent),
    canActivate: [publicGuard]
  },
  {
    path: 'dashboard',
    // loadComponent: () => import('./presentation/features/dashboard/dashboard.component').then(m => m.DashboardComponent), // Todavía no existe
    loadComponent: () => import('./presentation/features/auth/login/login.component').then(m => m.LoginComponent), // Placeholder por ahora
    canActivate: [authGuard]
  },
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
