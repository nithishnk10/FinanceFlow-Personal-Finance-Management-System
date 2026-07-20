import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5000/api/report';

  getMonthlyReport() {
    return this.http.get<any>(this.apiUrl);
  }
}