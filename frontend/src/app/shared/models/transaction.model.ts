export interface Transaction {
  _id: string;
  type: 'Income' | 'Expense';
  amount: number;
  category: string;
  paymentMethod: string;
  description: string;
  date: string;
}