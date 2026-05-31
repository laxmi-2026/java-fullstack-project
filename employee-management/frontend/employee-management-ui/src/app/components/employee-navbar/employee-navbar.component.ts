import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-employee-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './employee-navbar.component.html',
  styleUrl: './employee-navbar.component.css'
})
export class EmployeeNavbarComponent {
  // No logic required — navigation handled by routerLink in template
}