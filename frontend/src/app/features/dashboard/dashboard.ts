import {
  Component,
  inject,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardService } from '../../core/services/dashboard';
import { DashboardResponse } from '../../shared/models/dashboard.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  private dashboardService = inject(DashboardService);
  private cdr = inject(ChangeDetectorRef);

  dashboardData?: DashboardResponse;

  ngOnInit(): void {

    this.dashboardService.getDashboard().subscribe({

      next: (response) => {

        this.dashboardData = response;

        // Force UI update
        this.cdr.detectChanges();
      },

      error: (err) => {
        console.error(err);
      }

    });

  }

}