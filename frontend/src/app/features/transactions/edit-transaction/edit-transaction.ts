import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ActivatedRoute } from '@angular/router';

import { TransactionService } from '../../../core/services/transaction';
import { Router } from '@angular/router';
import { CreateTransactionRequest } from '../../../shared/models/create-transaction.model';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-edit-transaction',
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
  templateUrl: './edit-transaction.html',
  styleUrl: './edit-transaction.css'
})
export class EditTransaction implements OnInit {

  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private transactionService = inject(TransactionService);
  private router = inject(Router);

  transactionId = '';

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

  ngOnInit(): void {

    this.transactionId =
      this.route.snapshot.paramMap.get('id')!;

    this.transactionService
      .getTransactionById(this.transactionId)
      .subscribe({

        next: (response) => {

            this.transactionForm.patchValue({

                type: response.type,

                amount: response.amount.toString(),

                category: response.category,

                paymentMethod: response.paymentMethod,

                description: response.description,

                date: response.date.substring(0, 10)

            });

        },

        error: (err) => {
          console.error(err);
        }

      });

  }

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

    this.transactionService
      .updateTransaction(this.transactionId, transaction)
      .subscribe({

        next: (response) => {


          this.router.navigate(['/transactions']);

        },

        error: (err) => {
          console.error(err);
        }

      });

  }

}