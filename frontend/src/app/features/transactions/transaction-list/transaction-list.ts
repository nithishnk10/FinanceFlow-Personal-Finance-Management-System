import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { TransactionService } from '../../../core/services/transaction';
import { Transaction } from '../../../shared/models/transaction.model';
import { Router,RouterLink  } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, MatFormFieldModule,MatInputModule,MatSelectModule,MatButtonModule,MatIconModule,MatCardModule,MatTableModule],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.css'
})
export class TransactionList implements OnInit {

  private transactionService = inject(TransactionService);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);

  transactions: Transaction[] = [];
  displayedColumns: string[] = [
    'type',
    'amount',
    'category',
    'paymentMethod',
    'description',
    'date',
    'edit',
    'delete'
  ];
  allTransactions: Transaction[] = [];
  searchText = '';
  selectedType = '';
  selectedCategory = '';
  selectedSort = '';
  categories: string[] = [];

  ngOnInit(): void {
    this.loadTransactions();
  }

  loadTransactions(): void {

    this.transactionService.getTransactions().subscribe({

      next: (response) => {

        this.allTransactions = response;

        this.transactions = response;
        this.categories = [...new Set(response.map(transaction => transaction.category))];

        this.cdr.detectChanges();
      },

      error: (err) => {
        console.error(err);
      }

    });

  }
  searchTransactions(): void {

    const search = this.searchText.toLowerCase().trim();

    let filteredTransactions = this.allTransactions.filter(transaction => {

      const matchesSearch =
        transaction.category.toLowerCase().includes(search) ||
        transaction.description.toLowerCase().includes(search) ||
        transaction.type.toLowerCase().includes(search) ||
        transaction.paymentMethod.toLowerCase().includes(search);

      const matchesType =
        this.selectedType === '' ||
        transaction.type === this.selectedType;

      const matchesCategory =
        this.selectedCategory === '' ||
        transaction.category === this.selectedCategory;

      return matchesSearch && matchesType && matchesCategory;

    });

    switch (this.selectedSort) {

      case 'newest':
        filteredTransactions.sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        break;

      case 'oldest':
        filteredTransactions.sort(
          (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
        );
        break;

      case 'lowToHigh':
        filteredTransactions.sort((a, b) => a.amount - b.amount);
        break;

      case 'highToLow':
        filteredTransactions.sort((a, b) => b.amount - a.amount);
        break;

    }

    this.transactions = filteredTransactions;

  }
  editTransaction(id: string) {

    this.router.navigate(['/transactions/edit', id]);

  }
  deleteTransaction(id: string) {

    const confirmed = confirm('Are you sure you want to delete this transaction?');

    if (!confirmed) {
      return;
    }

    this.transactionService.deleteTransaction(id).subscribe({

      next: () => {



        this.loadTransactions();

      },

      error: (err) => {

        console.error(err);

      }

    });

  }
  
  exportToPDF() {

    const doc = new jsPDF();

    doc.text('FinanceFlow - Transactions Report', 14, 15);

    autoTable(doc, {
      startY: 25,

      head: [['Date', 'Type', 'Category', 'Amount']],

      body: this.transactions.map(transaction => [
        new Date(transaction.date).toLocaleDateString(),
        transaction.type,
        transaction.category,
        `₹${transaction.amount}`
      ]),

      headStyles: {
        fillColor: [25, 118, 210],
        textColor: [255, 255, 255],
        fontStyle: 'bold'
      },

      alternateRowStyles: {
        fillColor: [245, 245, 245]
      },

      styles: {
        fontSize: 10,
        cellPadding: 3
      }
    });

    doc.save('transactions-report.pdf');

  }

  exportToExcel() {

    const data = this.transactions.map(transaction => ({
      Date: new Date(transaction.date).toLocaleDateString(),
      Type: transaction.type,
      Category: transaction.category,
      Amount: transaction.amount
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      'Transactions'
    );

    const excelBuffer = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array'
    });

    const file = new Blob(
      [excelBuffer],
      {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
      }
    );

    saveAs(file, 'transactions-report.xlsx');

  }

}