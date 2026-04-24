import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-create-wallet-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule
  ],
  template: `
    <h2 mat-dialog-title>Nueva Billetera</h2>
    <mat-dialog-content>
      <form [formGroup]="walletForm" class="dialog-form">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Nombre de la billetera</mat-label>
          <input matInput formControlName="name" placeholder="Ej. Ahorros">
        </mat-form-field>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Moneda</mat-label>
          <mat-select formControlName="currency">
            <mat-option value="USD">USD - Dólares</mat-option>
            <mat-option value="EUR">EUR - Euros</mat-option>
            <mat-option value="COP">COP - Pesos Col</mat-option>
            <mat-option value="MXN">MXN - Pesos Mex</mat-option>
          </mat-select>
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="onNoClick()">Cancelar</button>
      <button mat-raised-button color="primary" [disabled]="walletForm.invalid" (click)="onSubmit()">Crear</button>
    </mat-dialog-actions>
  `,
  styles: [`
    .dialog-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
      min-width: 300px;
      padding-top: 8px;
    }
    .full-width {
      width: 100%;
    }
  `]
})
export class CreateWalletDialogComponent {
  walletForm: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<CreateWalletDialogComponent>,
    private fb: FormBuilder
  ) {
    this.walletForm = this.fb.group({
      name: ['', Validators.required],
      currency: ['USD', Validators.required]
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  onSubmit() {
    if (this.walletForm.valid) {
      this.dialogRef.close(this.walletForm.value);
    }
  }
}
