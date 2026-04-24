import { Component } from '@angular/core';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { AuthService } from '../../../../core/services/auth.service';
import { NotificationService } from '../../../../shared/services/notification.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  loginForm: FormGroup;
  hidePassword = true;
  isLoginMode = true;

  constructor(
    private fb: FormBuilder,
    public authService: AuthService,
    private router: Router,
    private notificationService: NotificationService,
  ) {
    this.loginForm = this.fb.group({
      name: [''],
      email: ['test@nanobank.com', [Validators.required, Validators.email]],
      password: ['password123', Validators.required],
    });
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
    if (this.isLoginMode) {
      this.loginForm.get('name')?.clearValidators();
    } else {
      this.loginForm.get('name')?.setValidators([Validators.required]);
    }
    this.loginForm.get('name')?.updateValueAndValidity();

    // Si entramos a modo registro limpiamos contraseñas y correos por defecto
    if (!this.isLoginMode && this.loginForm.get('email')?.value === 'test@nanobank.com') {
      this.loginForm.reset({ email: '', password: '', name: '' });
    }
  }

  async onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    try {
      if (this.isLoginMode) {
        await this.authService.login({
          email: this.loginForm.value.email,
          password: this.loginForm.value.password,
        });
        this.notificationService.toast('Bienvenido a NanoBank Ledger', 'success');
      } else {
        await this.authService.register({
          name: this.loginForm.value.name,
          email: this.loginForm.value.email,
          password: this.loginForm.value.password,
        });
        this.notificationService.toast('Cuenta creada exitosamente', 'success');
      }
      this.router.navigate(['/dashboard']);
    } catch (error: any) {
      // Intentamos obtener el mensaje del Backend si existe, si no damos un genérico legible
      const backendMsg = error.error?.message || error.error;
      const displayMsg =
        typeof backendMsg === 'string'
          ? backendMsg
          : this.isLoginMode
            ? 'Credenciales incorrectas o problema de red'
            : 'No se pudo crear la cuenta, revise los datos';

      this.notificationService.error(
        this.isLoginMode ? 'Error de Ingreso' : 'Error en Registro',
        displayMsg,
      );
    }
  }
}
