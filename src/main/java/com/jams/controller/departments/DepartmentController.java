package com.jams.controller.departments;

import com.jams.service.departments.DepartmentService;
import com.jams.entity.departments.Department;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;


import java.util.List;

@RestController
@RequestMapping ("/api/departments")
public class DepartmentController {

    private final DepartmentService departmentService;

    public DepartmentController(DepartmentService departmentService) {
        this.departmentService = departmentService;
    }

    @GetMapping
    public List<Department> getAllDepartments() {
        return departmentService.getAllDepartments();
    }

    @PostMapping 
    public ResponseEntity<Department> createDepartment(@RequestBody Department department) {
        Department savedDepartment = departmentService.createDepartment(department);
        
        return ResponseEntity.status(HttpStatus.CREATED).body(savedDepartment);
    }

    @PutMapping("/{encodedId}")
    public ResponseEntity<Department> updateDepartment(@PathVariable String encodedId, @RequestBody Department department) {
        Department updatedDepartment = departmentService.updateDepartment(encodedId, department);

        return ResponseEntity.ok(updatedDepartment);
    }

    @GetMapping("/{encodedId}")
    public ResponseEntity<Department> getDepartmentById(
            @PathVariable String encodedId) {

        Department department =
                departmentService.getDepartmentById(encodedId);

        return ResponseEntity.ok(department);
    }
    @DeleteMapping("/{encodedId}")
    public ResponseEntity<Void> deleteDepartment(
            @PathVariable String encodedId) {

        departmentService.deleteDepartment(encodedId);

        return ResponseEntity.noContent().build();
}
}
