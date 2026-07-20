import { Component, OnInit, inject,ChangeDetectorRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';
import { TransactionService } from '../../core/services/transaction';

Chart.register(...registerables);

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './analytics.html',
  styleUrls: ['./analytics.css']
})
export class Analytics implements OnInit {
  


  private transactionService = inject(TransactionService);
  private cdr = inject(ChangeDetectorRef);

  analytics: any[] = [];
  totalExpense = 0;

  chart: Chart | undefined;

  ngOnInit(): void {
    this.transactionService.getCategoryAnalytics().subscribe({
      next: (data) => {

          this.analytics = data;

          this.totalExpense = data.reduce(
            (sum, item) => sum + item.total,
            0
          );
          this.cdr.detectChanges();
          this.createChart();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
  createChart() {

    if (this.chart) {
      this.chart.destroy();
    }

    this.chart = new Chart('expenseChart', {
      type: 'pie',
      data: {
        labels: this.analytics.map(item => item._id),
        datasets: [
  {
            data: this.analytics.map(item => item.total),

            backgroundColor: [
              '#4CAF50',
              '#2196F3',
              '#FF9800',
              '#9C27B0',
              '#F44336',
              '#00BCD4',
              '#795548'
            ],

            borderColor: '#ffffff',
            borderWidth: 2,

            hoverOffset: 15
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
          legend: {
            position: 'bottom'
          },
          tooltip: {
            callbacks: {
              label: (context) => {
                return `${context.label}: ₹${context.raw}`;
              }
            }
          }
        }
      }
    });

  }
}