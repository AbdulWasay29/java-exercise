import { Component, OnChanges, input, output, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatLabel } from '@angular/material/form-field';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { Report } from '../report';
import { ReportService } from '../report.service';

@Component({
  selector: 'app-report-dropdown',
  imports: [MatCardModule, ReactiveFormsModule, MatLabel, MatSelectModule, MatOptionModule],
  templateUrl: './report-dropdown.html',
  styleUrl: './report-dropdown.scss'
})
export class ReportDropdown implements OnChanges {
  constructor(protected reportService: ReportService) {}

  employeeId = input<number>(0);
  reports = signal<Report[]>([]);
  selected = output<Report>();
  formGroup = new FormGroup({ report: new FormControl<Report | null>(null) });

  ngOnChanges(): void {
    this.formGroup.reset();
    this.loadReports();
  }

  loadReports(): void {
    const employeeId = this.employeeId();
    if (employeeId <= 0) {
      this.reports.set([]);
      return;
    }

    this.reportService.getAllById(employeeId).subscribe({
      next: (payload: Report[]) => this.reports.set(payload),
      error: (error: Error) => console.error(error)
    });
  }

  reportSelected(selection: MatSelectChange): void {
    this.selected.emit(selection.value);
  }
}
