import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Employee, PageResponse, DashboardStats } from '../models/employee.model';


/**
 * Service responsible for all HTTP communication with the Employee REST API.
 * All components interact with the backend through this service.
 */
@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private readonly BASE_URL = 'http://localhost:8080/api/employees';

  constructor(private http: HttpClient) {}

  getAll(
    page: number = 0,
    size: number = 5,
    search: string = '',
    sortBy: string = 'id',
    dir: string = 'desc'
  ): Observable<PageResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sortBy', sortBy)
      .set('dir', dir);

    // Append search keyword only when the user has typed something
    if (search && search.trim() !== '') {
      params = params.set('search', search.trim());
    }

    return this.http.get<PageResponse>(this.BASE_URL, { params })
      .pipe(catchError(this.handleError));
  }

  getById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.BASE_URL}/${id}`)
      .pipe(catchError(this.handleError));
  }

  create(employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(this.BASE_URL, employee)
      .pipe(
        tap(res => console.log('Employee created, id:', res.id)),
        catchError(this.handleError)
      );
  }

  update(id: number, employee: Employee): Observable<Employee> {
    return this.http.put<Employee>(`${this.BASE_URL}/${id}`, employee)
      .pipe(
        tap(res => console.log('Employee updated, id:', res.id)),
        catchError(this.handleError)
      );
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.BASE_URL}/${id}`)
      .pipe(catchError(this.handleError));
  }

  getStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.BASE_URL}/stats`)
      .pipe(catchError(this.handleError));
  }

  /**
   * Centralized HTTP error handler.
   * For 400 errors, the raw error object is returned so the form component
   * can map field-level validation messages directly to form controls.
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred. Please try again.';

    if (error.error instanceof ErrorEvent) {
      // Client-side or network error
      errorMessage = 'Cannot connect to server. Please check your connection.';
    } else {
      switch (error.status) {
        case 0:
          errorMessage = 'Backend server is not running. Start Spring Boot first.';
          break;
        case 400:
          // Return raw error so the form can display per-field validation messages
          return throwError(() => error.error);
        case 404:
          errorMessage = error.error?.message || 'Resource not found.';
          break;
        case 409:
          errorMessage = error.error?.message || 'Duplicate entry.';
          break;
        case 500:
          errorMessage = 'Server error. Please try again later.';
          break;
      }
    }

    console.error('API Error:', error);
    return throwError(() => new Error(errorMessage));
  }
}