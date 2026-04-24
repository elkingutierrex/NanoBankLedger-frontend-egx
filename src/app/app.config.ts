import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/interceptors/auth.interceptor';

import { routes } from './app.routes';
import { environment } from '../environments/environment';

import { WalletRepository } from './data/repositories/wallet.repository';
import { WalletMockService } from './data/services/mock/wallet-mock.service';
import { ApiWalletService } from './data/services/api/wallet-api.service';

import { AuthRepository } from './data/repositories/auth.repository';
import { AuthMockService } from './data/services/mock/auth-mock.service';
import { ApiAuthService } from './data/services/api/auth-api.service';

import { TransactionRepository } from './data/repositories/transaction.repository';
import { TransactionMockService } from './data/services/mock/transaction-mock.service';
import { ApiTransactionService } from './data/services/api/transaction-api.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(), 
    provideRouter(routes),
    provideAnimations(),
    provideHttpClient(withInterceptors([authInterceptor])),
    { provide: WalletRepository, useClass: environment.mock ? WalletMockService : ApiWalletService },
    { provide: AuthRepository, useClass: environment.mock ? AuthMockService : ApiAuthService }, 
    { provide: TransactionRepository, useClass: environment.mock ? TransactionMockService : ApiTransactionService }
  ]
};
