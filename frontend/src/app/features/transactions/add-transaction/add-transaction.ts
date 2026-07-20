import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import { TransactionService } from '../../../core/services/transaction';
import { CreateTransactionRequest } from '../../../shared/models/create-transaction.model';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-add-transaction',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './add-transaction.html',
  styleUrl: './add-transaction.css'
})
export class AddTransaction {

  private fb = inject(FormBuilder);
  private transactionService = inject(TransactionService);

  private router = inject(Router);

  transactionForm = this.fb.group({

    type: ['', Validators.required],

    amount: [
      '',
      [
        Validators.required,
        Validators.min(1)
      ]
    ],

    category: ['', Validators.required],

    paymentMethod: ['', Validators.required],

    description: ['', Validators.required],

    date: ['', Validators.required]

  });

  onSubmit() {

    if (this.transactionForm.invalid) {
      this.transactionForm.markAllAsTouched();
      return;
    }

    const transaction: CreateTransactionRequest = {
      type: this.transactionForm.value.type as 'Income' | 'Expense',
      amount: Number(this.transactionForm.value.amount),
      category: this.transactionForm.value.category!,
      paymentMethod: this.transactionForm.value.paymentMethod!,
      description: this.transactionForm.value.description!,
      date: this.transactionForm.value.date!
    };

    this.transactionService.createTransaction(transaction).subscribe({

      next: (response) => {
        this.router.navigate(['/transactions']);

      },

      error: (err) => {
        console.error(err);
      }

    });

  }

}