import { TestBed } from '@angular/core/testing';
import { DashboardService } from './dashboard.service';
import { WalletRepository } from '../../data/repositories/wallet.repository';
import { MockWalletService } from '../../data/services/mock/wallet-mock.service';
import { TransactionRepository } from '../../data/repositories/transaction.repository';
import { TransactionMockService } from '../../data/services/mock/transaction-mock.service';
import { Transaction } from '../models/transaction.model';

describe('DashboardService', () => {
  let service: DashboardService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        DashboardService,
        { provide: WalletRepository, useClass: MockWalletService },
        { provide: TransactionRepository, useClass: TransactionMockService }
      ]
    });
    service = TestBed.inject(DashboardService);
  });

  it('should create the dashboard service successfully', () => {
    expect(service).toBeTruthy();
  });

  it('should load initial default data correctly', async () => {
    await service.loadInitialData();
    expect(service.wallets().length).toBeGreaterThan(0);
    // Verificar que las transacciones asociadas se cargaron (las keys son las ID de las billeteras)
    expect(Object.keys(service.transactions()).length).toBeGreaterThan(0);
  });

  it('should create a wallet with an initial balance and register an INCOME transaction', async () => {
    await service.loadInitialData();
    const initialWalletsLen = service.wallets().length;

    await service.createWallet('Test Wallet', 100);

    const newWallets = service.wallets();
    expect(newWallets.length).toBe(initialWalletsLen + 1);
    
    // Obtener la billetera recién creada (es la última)
    const newWallet = newWallets[newWallets.length - 1];
    expect(newWallet.name).toBe('Test Wallet');
    expect(newWallet.balance).toBe(100);

    // Verificar que generó la transacción inicial de Ingreso
    const walletTransactions = service.transactions()[newWallet.id];
    expect(walletTransactions.length).toBe(1);
    expect(walletTransactions[0].type).toBe('INCOME');
    expect(walletTransactions[0].amount).toBe(100);
    expect(walletTransactions[0].description).toBe('Saldo Inicial');
  });

  it('should accurately calculate and update balances when moving a transaction', async () => {
    await service.loadInitialData();

    // Para no depender del mock estático inicial (que no conocemos), creamos dos nuevas limpias:
    await service.createWallet('W1', 100);
    await service.createWallet('W2', 200);

    const w1 = service.wallets().find(w => w.name === 'W1')!;
    const w2 = service.wallets().find(w => w.name === 'W2')!;

    // Transacción manual a W1: Gasto de $50
    const tx: Partial<Transaction> = {
      type: 'EXPENSE',
      amount: 50,
      category: 'Test',
      description: 'Test tx',
      walletId: w1.id
    };

    await service.createTransaction(tx as Transaction);
    
    // Verificamos saldos post-creación: W1=100-50=50, W2=200
    let w1Updated = service.wallets().find(w => w.id === w1.id)!;
    expect(w1Updated.balance).toBe(50); // Comprobamos que decreció

    // Get the created transaction (the latest expense on w1)
    const w1Txs = service.transactions()[w1.id];
    const createdTx = w1Txs.find(t => t.description === 'Test tx')!;

    // === MOVER LA TRANSACCIÓN ===
    // Movemos el gasto a W2. 
    // Comportamiento esperado: Se restaura (+50) en W1, y se deduce (-50) en W2.
    // Saldos finales: W1: 100, W2: 150
    await service.moveTransaction(createdTx.id, w1.id, w2.id);

    const w1Final = service.wallets().find(w => w.id === w1.id)!;
    const w2Final = service.wallets().find(w => w.id === w2.id)!;

    expect(w1Final.balance).toBe(100); 
    expect(w2Final.balance).toBe(150);

    // Verificar que la transacción cambió de lista de W1 a W2
    const w1TxsFinal = service.transactions()[w1.id];
    const w2TxsFinal = service.transactions()[w2.id];

    expect(w1TxsFinal.find(t => t.id === createdTx.id)).toBeUndefined();
    expect(w2TxsFinal.find(t => t.id === createdTx.id)).toBeDefined();
    expect(w2TxsFinal.find(t => t.id === createdTx.id)!.walletId).toBe(w2.id); // Debe estar actualizado
  });
});
