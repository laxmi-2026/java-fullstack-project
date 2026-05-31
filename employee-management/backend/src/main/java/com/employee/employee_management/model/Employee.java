package com.employee.employee_management.model;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDate;

/**
 * Employee Entity
 *
 * @Entity  → Hibernate maps this Java class to a database table
 * @Table   → specifies the exact table name in MySQL
 * @Data    → Lombok generates all getters, setters, toString, equals, hashCode
 * @NoArgsConstructor → Lombok generates empty constructor (required by JPA)
 * @AllArgsConstructor → Lombok generates constructor with all fields
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "employees")
public class Employee {

    /**
     * Primary Key
     * @Id → marks this as the primary key column
     * @GeneratedValue → MySQL auto-increments this (1, 2, 3, ...)
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ── Personal Info ─────────────────────────────────────────────────

    @NotBlank(message = "First name is required")
    @Size(min = 2, max = 50, message = "First name must be 2-50 characters")
    @Column(name = "first_name", nullable = false, length = 50)
    private String firstName;

    @NotBlank(message = "Last name is required")
    @Size(min = 2, max = 50, message = "Last name must be 2-50 characters")
    @Column(name = "last_name", nullable = false, length = 50)
    private String lastName;

    @NotBlank(message = "Email is required")
    @Email(message = "Please enter a valid email address")
    @Column(name = "email", nullable = false, unique = true, length = 100)
    private String email;

    @Pattern(
            regexp = "^\\+[0-9]{7,15}$",
            message = "Phone number must be in valid format"
    )
    @Column(name = "phone", length = 20)
    private String phone;

    // ── Job Info ──────────────────────────────────────────────────────

    @NotBlank(message = "Department is required")
    @Column(name = "department", nullable = false, length = 50)
    private String department;

    @NotBlank(message = "Position is required")
    @Column(name = "position", nullable = false, length = 100)
    private String position;

    @NotNull(message = "Salary is required")
    @Min(value = 1000, message = "Salary must be at least 1000")
    @Column(name = "salary", nullable = false)
    private Double salary;

    @Column(name = "join_date")
    private LocalDate joinDate;

    //Status: ACTIVE or INACTIVE Set default to ACTIVE for all new employees

    @Column(name = "status", length = 10)
    private String status = "ACTIVE";

    @Column(name = "city", length = 50)
    private String city;

    @Column(name = "country", length = 50)
    private String country;
}

