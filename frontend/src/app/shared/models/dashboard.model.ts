export interface DashboardResponse {
  currentBalance: number;
  totalIncome: number;
  totalExpense: number;
  totalSavings: number;
  topSpendingCategory: string;
  recentTransactions: Transaction[];
}

export interface Transaction {
  _id: string;
  type: 'Income' | 'Expense';
  amount: number;
  category: string;
  paymentMethod: string;
  description: string;
  date: string;
}