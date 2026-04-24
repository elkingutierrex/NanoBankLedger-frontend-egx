import { Injectable, computed, signal, inject } from '@angular/core';
import { WalletRepository } from '../../data/repositories/wallet.repository';
import { TransactionRepository } from '../../data/repositories/transaction.repository';
import { Wallet } from '../models/wallet.model';
import { Transaction } from '../models/transaction.model';
import { firstValueFrom } from 'rxjs';

/**
 * State Management using Signals para Billeteras y Transacciones
 */
@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private walletRepo = inject(WalletRepository);
  private transactionRepo = inject(TransactionRepository);

  private _wallets = signal<Wallet[]>([]);
  private _transactions = signal<Record<string, Transaction[]>>({});
  private _isLoading = signal<boolean>(false);

  public wallets = this._wallets.asReadonly();
  public transactions = this._transactions.asReadonly();
  public isLoading = this._isLoading.asReadonly();

  async loadInitialData() {
    this._isLoading.set(true);
    try {
      const wallets = await firstValueFrom(this.walletRepo.getWallets());
      this._wallets.set(wallets);
      
      const txMap: Record<string, Transaction[]> = {};
      for (const w of wallets) {
        txMap[w.id] = await firstValueFrom(this.transactionRepo.getTransactionsByWallet(w.id));
      }
      this._transactions.set(txMap);
    } finally {
      this._isLoading.set(false);
    }
  }

  async moveTransaction(transactionId: string, currentWalletId: string, newWalletId: string) {
    if (currentWalletId === newWalletId) return;

    // Optimistic update
    const currentMap = this._transactions();
    const txToMove = currentMap[currentWalletId].find(t => t.id === transactionId);
    if (!txToMove) return;

    const newCurrent = currentMap[currentWalletId].filter(t => t.id !== transactionId);
    const newTarget = [...(currentMap[newWalletId] || []), { ...txToMove, walletId: newWalletId }];

    this._transactions.update(map => ({
      ...map,
      [currentWalletId]: newCurrent,
      [newWalletId]: newTarget
    }));

    try {
      await firstValueFrom(this.transactionRepo.moveTransaction(transactionId, currentWalletId, newWalletId));
      // Actualizar saldos
      await firstValueFrom(this.walletRepo.updateWalletBalance(currentWalletId, txToMove.type === 'INCOME' ? -txToMove.amount : txToMove.amount));
      await firstValueFrom(this.walletRepo.updateWalletBalance(newWalletId, txToMove.type === 'INCOME' ? txToMove.amount : -txToMove.amount));
      
      // Recargar saldos
      const wallets = await firstValueFrom(this.walletRepo.getWallets());
      this._wallets.set(wallets);
    } catch (e) {
      // Revertir si falla
      await this.loadInitialData();
    }
  }
}
