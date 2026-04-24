import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { FormsModule } from '@angular/forms';

// Material
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import { DashboardService } from '../../../core/services/dashboard.service';
import { Transaction } from '../../../core/models/transaction.model';
import { Wallet } from '../../../core/models/wallet.model';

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
    FormsModule,
    CurrencyPipe,
    DatePipe
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  filterCategory = '';
  
  constructor(public dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.loadInitialData();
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
