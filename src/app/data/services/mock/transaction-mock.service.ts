import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { Transaction } from '../../../core/models/transaction.model';
import { TransactionRepository } from '../../repositories/transaction.repository';

@Injectable({
  providedIn: 'root'
})
export class TransactionMockService extends TransactionRepository {
  private transactions: Transaction[] = [
    { id: 't1', walletId: 'w1', amount: 5000, type: 'INCOME', category: 'Salario', description: 'Pago quincena', date: new Date('2026-04-20') },
    { id: 't2', walletId: 'w2', amount: 50, type: 'EXPENSE', category: 'Comida', description: 'Pizza', date: new Date('2026-04-22') },
    { id: 't3', walletId: 'w3', amount: 15000, type: 'INCOME', category: 'Inversión', description: 'Bolsa', date: new Date('2026-04-23') }
  ];

  getTransactionsByWallet(walletId: string): Observable<Transaction[]> {
    return of(this.transactions.filter(t => t.walletId === walletId)).pipe(delay(300));
  }

  createTransaction(transaction: Partial<Transaction>): Observable<Transaction> {
    const newTx: Transaction = {
      id: `t${this.transactions.length + 1}`,
      walletId: transaction.walletId!,
      amount: transaction.amount || 0,
      type: transaction.type || 'EXPENSE',
      category: transaction.category || 'Varios',
      description: transaction.description || '',
      date: transaction.date || new Date()
    };
    this.transactions.push(newTx);
    return of(newTx).pipe(delay(300));
  }

  moveTransaction(transactionId: string, sourceWalletId: string, targetWalletId: string): Observable<boolean> {
    const tx = this.transactions.find(t => t.id === transactionId);
    if (tx && tx.walletId === sourceWalletId) {
      tx.walletId = targetWalletId;
      return of(true).pipe(delay(300));
    }
    return of(false).pipe(delay(300));
  }
}
