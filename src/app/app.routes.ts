import { Routes } from '@angular/router';
import { authGuard, publicGuard } from './core/guards/auth.guard';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login', // Default rule #1: Redirect fully to login initially
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./presentation/features/auth/login/login.component').then(m => m.LoginComponent),
    canActivate: [publicGuard] // publicGuard prevents accessing login if already authenticated
  },
  {
    path: '', // Base path for secure routes
    component: MainLayoutComponent,
    canActivate: [authGuard], // Strict protection for children
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./presentation/features/dashboard/dashboard.component').then(m => m.DashboardComponent)
      }
    ]
  },
  {
    path: '**', // Fallback for unmatched URLs
    redirectTo: 'login'
  }
];
