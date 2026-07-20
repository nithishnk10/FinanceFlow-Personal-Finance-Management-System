import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Transaction } from '../../shared/models/transaction.model';
import { CreateTransactionRequest } from '../../shared/models/create-transaction.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/transactions`;

  getTransactions(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(this.apiUrl);
  }
  createTransaction(transaction: CreateTransactionRequest) {
    return this.http.post<Transaction>(this.apiUrl, transaction);
  }
  getTransactionById(id: string) {
    return this.http.get<Transaction>(`${this.apiUrl}/${id}`);
  }
  updateTransaction(
    id: string,
    transaction: CreateTransactionRequest
  ) {
    return this.http.put<Transaction>(
      `${this.apiUrl}/${id}`,
      transaction
    );
  }
  deleteTransaction(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  
  getCategoryAnalytics() {
    return this.http.get<any[]>(
      `${environment.apiUrl}/analytics/category`
    );
  }

}