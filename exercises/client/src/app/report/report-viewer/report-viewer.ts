import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Employee } from '@app/employee/employee';
import { EmployeeDropdown } from '@app/employee/employee-dropdown/employee-dropdown';
import { Expense } from '@app/expense/expense';
import { ExpenseService } from '@app/expense/expense.service';
import { Report } from '../report';
import { ReportItem } from '../report-item';
import { ReportDropdown } from '../report-dropdown/report-dropdown';
import { ReportTable } from '../report-table/report-table';
import { REPORT_DEFAULT } from '@app/constants';

@Component({
  selector: 'app-report-viewer',
  imports: [MatButtonModule, MatCardModule, EmployeeDropdown, ReportDropdown, ReportTable],
  templateUrl: './report-viewer.html',
  styleUrl: './report-viewer.scss'
})
export class ReportViewer {
  constructor(protected expenseService: ExpenseService) {}

  employeeId = signal<number>(0);
  report = signal<Report>(REPORT_DEFAULT);
  employeeExpenses = signal<Expense[]>([]);
  expensesForReport = signal<Expense[]>([]);

  employeeSelected(employee: Employee): void {
    this.employeeId.set(employee.id);
    this.report.set(REPORT_DEFAULT);
    this.expensesForReport.set([]);

    this.expenseService.getAllById(employee.id).subscribe({
      next: (payload: Expense[]) => this.employeeExpenses.set(payload),
      error: (error: Error) => console.error(error)
    });
  }

  reportSelected(report: Report): void {
    this.report.set(report);
    const expenseIds = report.items.map((item: ReportItem) => item.expenseId);
    const selectedExpenses = expenseIds
      .map((expenseId: number) => this.employeeExpenses().find((expense) => expense.id === expenseId))
      .filter((expense): expense is Expense => expense !== undefined);
    this.expensesForReport.set(selectedExpenses);
  }

  viewPDF(): void {
    window.open(`${this.expenseService.apiURL()}/reports/pdf/${this.report().id}`, '_blank');
  }
}
