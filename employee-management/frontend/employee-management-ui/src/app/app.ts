 import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeNavbarComponent } from './components/employee-navbar/employee-navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, EmployeeNavbarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}