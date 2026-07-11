export type TransactionType = "credit" | "debit";

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  description: string;
  balanceAfterTransaction: number;
  createdAt: string;
}

export interface WalletState {
  balance: number;
  transactions: Transaction[];
}