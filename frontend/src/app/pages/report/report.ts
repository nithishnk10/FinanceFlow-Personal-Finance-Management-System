import { Component, inject, OnInit,ChangeDetectorRef  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportService } from '../../core/services/report.service';

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './report.html',
  styleUrl: './report.css'
})
export class Report implements OnInit {

  private reportService = inject(ReportService);
  private cdr = inject(ChangeDetectorRef);

  report: any = null;
  loading = true;
  error = '';

  ngOnInit() {
    this.reportService.getMonthlyReport().subscribe({
      next: (data) => {

        this.report = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error:', err);

        this.error = 'Failed to load report';
        this.loading = false;
      }
    });
  }
}