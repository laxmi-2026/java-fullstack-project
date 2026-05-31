export interface Employee {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  department: string;
  position: string;
  salary: number;
  joinDate?: string;
  status?: string;
  city?: string;
  country?: string;
}

export interface PageResponse {
  content: Employee[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}

export interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  inactiveEmployees: number;
  engineeringCount: number;
  hrCount: number;
  financeCount: number;
  marketingCount: number;
  salesCount: number;
}

export const DEPARTMENTS: string[] = [
  'Engineering',
  'Human Resources',
  'Finance',
  'Marketing',
  'Sales',
  'Operations',
  'Legal',
  'Design'
];