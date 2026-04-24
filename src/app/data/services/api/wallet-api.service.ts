import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WalletRepository } from '../../repositories/wallet.repository';
import { Wallet } from '../../../core/models/wallet.model';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiWalletService implements WalletRepository {
  private apiUrl = `${environment.apiUrl}/wallets`;

  constructor(private http: HttpClient) { }

  private getHeaders() {
    const token = localStorage.getItem('token') || 'user-dev-id';
    return new HttpHeaders().set('X-User-Id', token);
  }

  getWallets(): Observable<Wallet[]> {
    return this.http.get<Wallet[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  createWallet(walletInfo: Partial<Wallet>): Observable<Wallet> {
    return this.http.post<Wallet>(this.apiUrl, walletInfo, { headers: this.getHeaders() });
  }

  updateWalletBalance(walletId: string, amount: number): Observable<Wallet> {
    return this.http.patch<Wallet>(`${this.apiUrl}/${walletId}/balance`, { amount }, { headers: this.getHeaders() });
  }
}
