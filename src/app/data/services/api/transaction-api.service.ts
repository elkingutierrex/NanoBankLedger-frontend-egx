import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { TransactionRepository } from '../../repositories/transaction.repository';
import { Transaction } from '../../../core/models/transaction.model';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiTransactionService implements TransactionRepository {
  private apiUrl = `${environment.apiUrl}/transactions`;

  constructor(private http: HttpClient) {}

  getTransactionsByWallet(walletId: string): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${this.apiUrl}/wallet/${walletId}`);
  }

  createTransaction(transaction: Transaction): Observable<Transaction> {
    return this.http.post<Transaction>(this.apiUrl, {
        walletId: transaction.walletId,
        type: transaction.type,
        amount: transaction.amount,
        category: transaction.category,
        description: transaction.description
    });
  }

  moveTransaction(transactionId: string, sourceWalletId: string, targetWalletId: string): Observable<boolean> {
    return this.http.patch<void>(`${this.apiUrl}/${transactionId}/move`, null, {
        params: { newWalletId: targetWalletId }
    }).pipe(
      map(() => true)
    );
  }
}
