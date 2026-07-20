import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { BudgetService } from '../../core/services/budget.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-budget',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './budget.html',
  styleUrl: './budget.css',
})
export class Budget implements OnInit {

  budgetAmount = 0;
  totalSpent = 0;
  remaining = 0;
  percentageUsed = 0;

  constructor(
    private budgetService: BudgetService,
    private cdr: ChangeDetectorRef
  ) {}
  ngOnInit(): void {
    this.budgetService.getBudget().subscribe({
      next: (data) => {

        this.budgetAmount = data.amount;
        this.totalSpent = data.totalSpent;
        this.remaining = data.remaining;
        this.percentageUsed = data.percentageUsed;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
  saveBudget(): void {
    this.budgetService.saveBudget(this.budgetAmount).subscribe({
      next: (response) => {
        this.budgetAmount = response.amount;
        alert('Budget saved successfully!');
      },
      error: (err) => {
        console.error(err);
        alert('Failed to save budget.');
      }
    });
  }
  getProgressColor(): string {
    if (this.percentageUsed >= 90) {
      return '#f44336'; // Red
    }

    if (this.percentageUsed >= 70) {
      return '#ff9800'; // Orange
    }

    return '#4caf50'; // Green
  }

}