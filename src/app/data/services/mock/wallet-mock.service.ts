import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';
import { Wallet } from '../../core/models/wallet.model';
import { WalletRepository } from '../repositories/wallet.repository';

@Injectable({
  providedIn: 'root'
})
export class WalletMockService extends WalletRepository {
  private wallets: Wallet[] = [
    { id: 'w1', name: 'Ahorros', balance: 5000.0, currency: 'USD', createdAt: new Date() },
    { id: 'w2', name: 'Gastos Corrientes', balance: 1200.5, currency: 'USD', createdAt: new Date() },
    { id: 'w3', name: 'Inversiones', balance: 15000.0, currency: 'USD', createdAt: new Date() }
  ];

  getWallets(): Observable<Wallet[]> {
    return of(this.wallets).pipe(delay(500));
  }

  createWallet(wallet: Partial<Wallet>): Observable<Wallet> {
    const newWallet: Wallet = {
      id: `w${this.wallets.length + 1}`,
      name: wallet.name || 'Nueva Billetera',
      balance: wallet.balance || 0,
      currency: wallet.currency || 'USD',
      createdAt: new Date()
    };
    this.wallets.push(newWallet);
    return of(newWallet).pipe(delay(500));
  }

  updateWalletBalance(walletId: string, amount: number): Observable<Wallet> {
    const w = this.wallets.find(w => w.id === walletId);
    if (!w) throw new Error('Billetera no encontrada');
    
    // Aquí implementamos lógica para simular backend (en tests se usa para balance +-)
    w.balance += amount;
    return of(w).pipe(delay(300));
  }
}
