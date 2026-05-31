import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { Employee, DashboardStats } from '../../models/employee.model';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent implements OnInit {

  employees: Employee[] = [];
  stats: DashboardStats | null = null;

  currentPage: number = 0;
  pageSize: number = 5;
  totalPages: number = 0;
  totalElements: number = 0;

  searchTerm: string = '';
  sortBy: string = 'id';
  sortDir: string = 'desc';

  loading: boolean = false;
  deletingId: number | null = null;

  alertMessage: string = '';
  alertType: string = 'success';

  private searchTimer: any = null;

  constructor(
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['msg'] === 'created') this.showAlert('Employee created successfully.', 'success');
      if (params['msg'] === 'updated') this.showAlert('Employee updated successfully.', 'success');
    });

    this.loadStats();
    this.loadEmployees();
  }

  loadStats(): void {
    this.employeeService.getStats().subscribe({
      next: (data) => this.stats = data,
      error: () => {}
    });
  }

  loadEmployees(): void {
    this.loading = true;
    this.employeeService.getAll(
      this.currentPage, this.pageSize,
      this.searchTerm, this.sortBy, this.sortDir
    ).subscribe({
      next: (page) => {
        this.employees     = page.content;
        this.totalPages    = page.totalPages;
        this.totalElements = page.totalElements;
        this.loading       = false;
      },
      error: (err) => {
        this.showAlert('Failed to load employees: ' + err.message, 'danger');
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    this.currentPage = 0;
    this.loadEmployees();
  }

  onSearchInput(): void {
    if (this.searchTimer) {
      clearTimeout(this.searchTimer);
    }
    this.searchTimer = setTimeout(() => {
      this.currentPage = 0;
      this.loadEmployees();
    }, 400);
  }

  clearSearch(): void {
    this.searchTerm  = '';
    this.currentPage = 0;
    this.loadEmployees();
  }

  onSort(field: string): void {
    this.sortDir     = (this.sortBy === field && this.sortDir === 'asc') ? 'desc' : 'asc';
    this.sortBy      = field;
    this.currentPage = 0;
    this.loadEmployees();
  }

  getSortIcon(field: string): string {
    if (this.sortBy !== field) return '↕️';
    return this.sortDir === 'asc' ? '↑' : '↓';
  }

  goToPage(page: number): void {
    if (page < 0 || page >= this.totalPages) return;
    this.currentPage = page;
    this.loadEmployees();
  }

  changePageSize(event: Event): void {
    this.pageSize    = +(event.target as HTMLSelectElement).value;
    this.currentPage = 0;
    this.loadEmployees();
  }

  /**
   * Returns a limited window of page numbers centered around the current page.
   * Prevents the pagination bar from becoming too wide with many pages.
   */
  getPageNumbers(): number[] {
    const maxVisible = 5;
    let start = Math.max(0, this.currentPage - Math.floor(maxVisible / 2));
    let end   = Math.min(this.totalPages, start + maxVisible);
    if (end - start < maxVisible) start = Math.max(0, end - maxVisible);

    const pages: number[] = [];
    for (let i = start; i < end; i++) pages.push(i);
    return pages;
  }

  onEdit(id: number): void {
    this.router.navigate(['/employees/edit', id]);
  }

  onAdd(): void {
    this.router.navigate(['/employees/add']);
  }

  onDelete(id: number, fullName: string): void {
    if (!window.confirm(`Delete "${fullName}"? This action cannot be undone.`)) return;

    this.deletingId = id;
    this.employeeService.delete(id).subscribe({
      next: () => {
        this.deletingId = null;
        this.showAlert(`"${fullName}" deleted successfully.`, 'success');

        if (this.employees.length === 1 && this.currentPage > 0) this.currentPage--;

        this.loadEmployees();
        this.loadStats();
      },
      error: (err) => {
        this.deletingId = null;
        this.showAlert('Delete failed: ' + err.message, 'danger');
      }
    });
  }

  getStatusBadgeClass(status: string | undefined): string {
    return status === 'ACTIVE' ? 'badge bg-success' : 'badge bg-secondary';
  }

  showAlert(message: string, type: string): void {
    this.alertMessage = message;
    this.alertType    = type;
    setTimeout(() => { this.alertMessage = ''; }, 4000);
  }

  getRangeStart(): number {
    return this.totalElements === 0 ? 0 : this.currentPage * this.pageSize + 1;
  }

  getRangeEnd(): number {
    return Math.min((this.currentPage + 1) * this.pageSize, this.totalElements);
  }
}