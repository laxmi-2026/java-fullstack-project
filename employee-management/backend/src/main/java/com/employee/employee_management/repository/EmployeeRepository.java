package com.employee.employee_management.repository;

import com.employee.employee_management.model.Employee;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository for Employee CRUD operations.
 * Spring Data JPA auto-implements standard methods like save(), findById(), delete(), findAll().
 */
@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    // Used for basic name search (first name or last name, case-insensitive)
    Page<Employee> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(
            String firstName, String lastName, Pageable pageable);

    // Used to prevent duplicate emails during employee creation
    boolean existsByEmail(String email);

    // Used during update — checks if email belongs to a different employee
    boolean existsByEmailAndIdNot(String email, Long id);

    Optional<Employee> findByEmail(String email);

    /**
     * Full-text search across name, email, department and position.
     * JPQL uses entity field names, not database column names.
     */
    @Query("SELECT e FROM Employee e WHERE " +
            "LOWER(e.firstName)  LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(e.lastName)   LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(e.email)      LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(e.department) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "LOWER(e.position)   LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
            "CAST(e.id AS string) LIKE CONCAT('%', :keyword, '%')")
    Page<Employee> searchByKeyword(@Param("keyword") String keyword, Pageable pageable);

    // Used for dashboard statistics
    long countByDepartment(String department);
    long countByStatus(String status);
}