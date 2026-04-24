import { Observable } from 'rxjs';
import { Transaction } from '../../core/models/transaction.model';

export abstract class TransactionRepository {
  abstract getTransactionsByWallet(walletId: string): Observable<Transaction[]>;
  abstract createTransaction(transaction: Partial<Transaction>): Observable<Transaction>;
  abstract moveTransaction(transactionId: string, sourceWalletId: string, targetWalletId: string): Observable<boolean>;
}
