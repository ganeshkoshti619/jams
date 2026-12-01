package com.jams.repository.departments;

import com.jams.entity.departments.Department;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DepartmentRepository extends JpaRepository<Department, Long> {

    boolean existsByDepartmentName(String departmentName);

    boolean existsByDepartmentNameAndDepartmentIdNot(String departmentName, long departmentId);
}
