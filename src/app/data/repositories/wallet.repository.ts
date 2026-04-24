import { Observable } from 'rxjs';
import { Wallet } from '../../core/models/wallet.model';

export abstract class WalletRepository {
  abstract getWallets(): Observable<Wallet[]>;
  abstract createWallet(wallet: Partial<Wallet>): Observable<Wallet>;
  abstract updateWalletBalance(walletId: string, amount: number): Observable<Wallet>;
}
