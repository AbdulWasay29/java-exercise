import { Component, OnInit, output, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatLabel, MatFormField } from '@angular/material/form-field';
import { ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';
import { Employee } from '@app/employee/employee';
import { EmployeeService } from '@app/employee/employee.service';

@Component({
  selector: 'app-employee-dropdown',
  imports: [MatCardModule, ReactiveFormsModule, MatLabel, MatFormField, MatSelectModule, MatOptionModule],
  templateUrl: './employee-dropdown.html',
  styleUrl: './employee-dropdown.scss'
})
export class EmployeeDropdown implements OnInit {
  constructor(protected employeeService: EmployeeService) {}

  employees = signal<Employee[]>([]);
  selected = output<Employee>();
  form = new FormGroup({ employee: new FormControl<Employee | null>(null) });

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employeeService.getAll().subscribe({
      next: (payload: Employee[]) => this.employees.set(payload),
      error: (error: Error) => console.error(error)
    });
  }

  onEmployeeSelectionChange(selection: MatSelectChange): void {
    this.selected.emit(selection.value);
  }
}
