import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { HttpClient } from '@angular/common/http';

import { routes } from './app.routes';
import { environment } from '../environments/environment';

import { WalletRepository } from './data/repositories/wallet.repository';
import { WalletMockService } from './data/services/mock/wallet-mock.service';
import { WalletApiService } from './data/services/api/wallet-api.service';

import { AuthRepository } from './data/repositories/auth.repository';
import { AuthMockService } from './data/services/mock/auth-mock.service';

import { TransactionRepository } from './data/repositories/transaction.repository';
import { TransactionMockService } from './data/services/mock/transaction-mock.service';

/** Factory para seleccionar qué implementación de WalletRepository usar */
export function walletRepositoryFactory(http: HttpClient) {
  return environment.mock ? new WalletMockService() : new WalletApiService(http);
}

/** Factory para seleccionar implementación Auth */
export function authRepositoryFactory(http: HttpClient) {
  return environment.mock ? new AuthMockService() : new AuthMockService(); // Por defecto mock hasta tener la api real
}

/** Factory para seleccionar implementación Transaction */
export function transactionRepositoryFactory(http: HttpClient) {
  return environment.mock ? new TransactionMockService() : new TransactionMockService(); // Temporalmente mock 
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    provideAnimationsAsync(),
    {
      provide: WalletRepository,
      useFactory: walletRepositoryFactory,
      deps: [HttpClient]
    },
    {
      provide: AuthRepository,
      useFactory: authRepositoryFactory,
      deps: [HttpClient]
    },
    {
      provide: TransactionRepository,
      useFactory: transactionRepositoryFactory,
      deps: [HttpClient]
    }
  ]
};
