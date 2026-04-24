import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Wallet } from '../../core/models/wallet.model';
import { WalletRepository } from '../repositories/wallet.repository';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class WalletApiService extends WalletRepository {
  private apiUrl = `${environment.apiUrl}/wallets`;

  constructor(private http: HttpClient) {
    super();
  }

  getWallets(): Observable<Wallet[]> {
    return this.http.get<Wallet[]>(this.apiUrl);
  }

  createWallet(wallet: Partial<Wallet>): Observable<Wallet> {
    return this.http.post<Wallet>(this.apiUrl, wallet);
  }

  updateWalletBalance(walletId: string, amount: number): Observable<Wallet> {
    return this.http.patch<Wallet>(`${this.apiUrl}/${walletId}/balance`, { amount });
  }
}
