package com.employee.employee_management.controller;


import com.employee.employee_management.model.Employee;
import com.employee.employee_management.service.EmployeeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.Map;

/**
 * REST controller for employee management.
 * Handles all HTTP requests under /api/employees.
 * All business logic is delegated to EmployeeService.
 */
@RestController
@RequestMapping("/api/employees")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "Employee Management", description = "APIs for managing employee records")
public class EmployeeController {

    private final EmployeeService service;

    @Operation(summary = "Get all employees with optional search and pagination")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Successfully retrieved list"),
            @ApiResponse(responseCode = "500", description = "Internal server error")
    })
    @GetMapping
    public ResponseEntity<Page<Employee>> getAllEmployees(
            @Parameter(description = "Search by name, email, department or position")
            @RequestParam(required = false)      String search,
            @RequestParam(defaultValue = "0")    int page,
            @RequestParam(defaultValue = "5")    int size,
            @RequestParam(defaultValue = "id")   String sortBy,
            @RequestParam(defaultValue = "desc") String dir
    ) {
        log.info("GET /api/employees - search={}, page={}, size={}", search, page, size);

        // If a search keyword is provided, use keyword search; otherwise return paginated list
        Page<Employee> result = (search != null && !search.trim().isEmpty())
                ? service.searchEmployees(search.trim(), page, size)
                : service.getAllEmployees(page, size, sortBy, dir);

        return ResponseEntity.ok(result);
    }

    @Operation(summary = "Get employee by ID")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Employee found"),
            @ApiResponse(responseCode = "404", description = "Employee not found")
    })
    @GetMapping("/{id}")
    public ResponseEntity<Employee> getById(@PathVariable Long id) {
        log.info("GET /api/employees/{}", id);
        return ResponseEntity.ok(service.getEmployeeById(id));
    }

    @Operation(summary = "Create a new employee")
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Employee created successfully"),
            @ApiResponse(responseCode = "400", description = "Validation failed"),
            @ApiResponse(responseCode = "409", description = "Email already exists")
    })
    @PostMapping
    public ResponseEntity<Employee> create(@Valid @RequestBody Employee employee) {
        log.info("POST /api/employees - {}", employee.getEmail());
        return new ResponseEntity<>(service.createEmployee(employee), HttpStatus.CREATED);
    }

    @Operation(summary = "Update an existing employee")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Employee updated successfully"),
            @ApiResponse(responseCode = "400", description = "Validation failed"),
            @ApiResponse(responseCode = "404", description = "Employee not found"),
            @ApiResponse(responseCode = "409", description = "Email already in use")
    })
    @PutMapping("/{id}")
    public ResponseEntity<Employee> update(
            @PathVariable Long id,
            @Valid @RequestBody Employee employee
    ) {
        log.info("PUT /api/employees/{}", id);
        return ResponseEntity.ok(service.updateEmployee(id, employee));
    }

    @Operation(summary = "Delete an employee")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Employee deleted successfully"),
            @ApiResponse(responseCode = "404", description = "Employee not found")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> delete(@PathVariable Long id) {
        log.info("DELETE /api/employees/{}", id);
        service.deleteEmployee(id);
        return ResponseEntity.ok(Map.of("message", "Employee deleted successfully", "id", id.toString()));
    }

    @Operation(summary = "Get dashboard statistics")
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        return ResponseEntity.ok(service.getDashboardStats());
    }
}
