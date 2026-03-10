export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id?: number;
  type: TransactionType;
  title: string;
  amount: number;
  spent_date: string;
  created_at?: string;
  updated_at?: string;
}

