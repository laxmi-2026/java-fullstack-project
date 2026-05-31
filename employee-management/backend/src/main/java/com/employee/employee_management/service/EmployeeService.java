package com.employee.employee_management.service;


import com.employee.employee_management.exception.DuplicateEmailException;
import com.employee.employee_management.exception.ResourceNotFoundException;
import com.employee.employee_management.model.Employee;
import com.employee.employee_management.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.Map;

/**
 * Service layer for all employee business logic.
 * All database interactions go through EmployeeRepository.
 */
@Service
@Slf4j
@RequiredArgsConstructor
@Transactional
public class EmployeeService {

    private final EmployeeRepository repository;

    @Transactional(readOnly = true)
    public Page<Employee> getAllEmployees(int page, int size, String sortBy, String dir) {
        Sort sort = dir.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();
        return repository.findAll(PageRequest.of(page, size, sort));
    }

    @Transactional(readOnly = true)
    public Page<Employee> searchEmployees(String keyword, int page, int size) {
        return repository.searchByKeyword(keyword, PageRequest.of(page, size));
    }

    @Transactional(readOnly = true)
    public Employee getEmployeeById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee", "id", id));
    }

    public Employee createEmployee(Employee employee) {
        log.info("Creating new employee: {} {}", employee.getFirstName(), employee.getLastName());

        // Business rule: email must be unique across all employees
        if (repository.existsByEmail(employee.getEmail())) {
            throw new DuplicateEmailException(employee.getEmail());
        }

        // Default join date to today if not provided
        if (employee.getJoinDate() == null) {
            employee.setJoinDate(LocalDate.now());
        }

        // Ensure status is always set for new employees
        if (employee.getStatus() == null || employee.getStatus().isEmpty()) {
            employee.setStatus("ACTIVE");
        }

        return repository.save(employee);
    }

    public Employee updateEmployee(Long id, Employee updatedData) {
        log.info("Updating employee id: {}", id);

        Employee existing = getEmployeeById(id);

        // Allow email update only if the new email is not taken by another employee
        if (!existing.getEmail().equals(updatedData.getEmail()) &&
                repository.existsByEmailAndIdNot(updatedData.getEmail(), id)) {
            throw new DuplicateEmailException(updatedData.getEmail());
        }

        existing.setFirstName(updatedData.getFirstName());
        existing.setLastName(updatedData.getLastName());
        existing.setEmail(updatedData.getEmail());
        existing.setPhone(updatedData.getPhone());
        existing.setDepartment(updatedData.getDepartment());
        existing.setPosition(updatedData.getPosition());
        existing.setSalary(updatedData.getSalary());
        existing.setCity(updatedData.getCity());
        existing.setCountry(updatedData.getCountry());
        existing.setStatus(updatedData.getStatus());

        // Only update join date if explicitly provided in the request
        if (updatedData.getJoinDate() != null) {
            existing.setJoinDate(updatedData.getJoinDate());
        }

        return repository.save(existing);
    }

    public void deleteEmployee(Long id) {
        log.info("Deleting employee id: {}", id);
        // Verify the employee exists before attempting delete
        Employee employee = getEmployeeById(id);
        repository.delete(employee);
    }

    /**
     * Aggregates employee counts by status and department for the dashboard.
     */
    @Transactional(readOnly = true)
    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalEmployees",    repository.count());
        stats.put("activeEmployees",   repository.countByStatus("ACTIVE"));
        stats.put("inactiveEmployees", repository.countByStatus("INACTIVE"));
        stats.put("engineeringCount",  repository.countByDepartment("Engineering"));
        stats.put("hrCount",           repository.countByDepartment("Human Resources"));
        stats.put("financeCount",      repository.countByDepartment("Finance"));
        stats.put("marketingCount",    repository.countByDepartment("Marketing"));
        stats.put("salesCount",        repository.countByDepartment("Sales"));
        return stats;
    }
}