export type TransactionType = 'INCOME' | 'EXPENSE';

export interface Transaction {
  id: string;
  walletId: string;
  amount: number;
  type: TransactionType;
  category: string;
  description: string;
  date: Date;
}
