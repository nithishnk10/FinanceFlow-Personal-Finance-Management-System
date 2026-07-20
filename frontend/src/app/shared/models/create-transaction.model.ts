export interface CreateTransactionRequest {
  type: 'Income' | 'Expense';
  amount: number;
  category: string;
  paymentMethod: string;
  description: string;
  date: string;
}