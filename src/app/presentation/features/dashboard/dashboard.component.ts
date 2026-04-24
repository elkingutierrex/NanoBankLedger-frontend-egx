import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

// Material
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialog, MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

import { DashboardService } from '../../../core/services/dashboard.service';
import { Transaction } from '../../../core/models/transaction.model';
import { Wallet } from '../../../core/models/wallet.model';
import { NotificationService } from '../../../shared/services/notification.service';

import { CreateWalletDialogComponent } from './components/create-wallet-dialog/create-wallet-dialog.component';
import { CreateTransactionDialogComponent } from './components/create-transaction-dialog/create-transaction-dialog.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    DragDropModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatDialogModule,
    FormsModule,
    CurrencyPipe,
    DatePipe,
    CreateWalletDialogComponent,
    CreateTransactionDialogComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  filterCategory = '';

  constructor(
    public dashboardService: DashboardService,
    private dialog: MatDialog,
    private notification: NotificationService
  ) { }

  ngOnInit() {
    this.dashboardService.loadInitialData();
  }

  openCreateWalletDialog() {
    const dialogRef = this.dialog.open(CreateWalletDialogComponent);
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.dashboardService.createWallet(result.name, result.initialBalance)
          .then(() => this.notification.toast('Billetera creada', 'success'))
          .catch(() => this.notification.error('Error', 'No se pudo crear la billetera'));
      }
    });
  }

  openCreateTransactionDialog() {
    const wallets = this.dashboardService.wallets();
    if (wallets.length === 0) {
      this.notification.error('Atención', 'Primero debes crear una billetera');
      return;
    }
    const dialogRef = this.dialog.open(CreateTransactionDialogComponent, {
      data: { wallets }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.dashboardService.createTransaction(result)
          .then(() => this.notification.toast('Transacción registrada', 'success'))
          .catch(() => this.notification.error('Error', 'No se pudo registrar la transacción'));
      }
    });
  }

  drop(event: CdkDragDrop<Transaction[]>, targetWalletId: string) {
    if (event.previousContainer === event.container) {
      // Movimiento en la misma billetera (podría ser para reordenar, pero aquí no es requerido)
    } else {
      const tx = event.item.data as Transaction;
      const originWalletId = tx.walletId;
      this.dashboardService.moveTransaction(tx.id, originWalletId, targetWalletId);
    }
  }

  getFilteredTransactions(walletId: string): Transaction[] {
    const txs = this.dashboardService.transactions()[walletId] || [];
    if (!this.filterCategory) return txs;
    return txs.filter((t: Transaction) => t.category.toLowerCase().includes(this.filterCategory.toLowerCase()));
  }

  get walletIds(): string[] {
    return this.dashboardService.wallets().map((w: Wallet) => w.id);
  }
}
