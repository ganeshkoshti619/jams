
package com.jams.service.departments;

import com.jams.entity.departments.Department;
import com.jams.repository.departments.DepartmentRepository;
import com.jams.service.IdEncoderService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class DepartmentService {

    private final DepartmentRepository departmentRepository;
    private final IdEncoderService idEncoderService;

    public DepartmentService(
            DepartmentRepository departmentRepository,
            IdEncoderService idEncoderService) {

        this.departmentRepository = departmentRepository;
        this.idEncoderService = idEncoderService;
    }

    // Get all non-deleted departments
    public List<Department> getAllDepartments() {

        return departmentRepository.findAll()
                .stream()
                .filter(department ->
                        !Boolean.TRUE.equals(department.getIsDeleted()))
                .peek(department ->
                        department.setEncodedId(
                                idEncoderService.encode(department.getDepartmentId())
                        ))
                .toList();
    }

    // Create department
    @Transactional
    public Department createDepartment(Department department) {

        if (department.getDepartmentName() == null ||
                department.getDepartmentName().isBlank()) {
            throw new IllegalArgumentException(
                    "Department name is required.");
        }

        department.setDepartmentName(
                department.getDepartmentName().trim());

        if (departmentRepository.existsByDepartmentName(
                department.getDepartmentName())) {
            throw new IllegalArgumentException(
                    "Department already exists.");
        }

        LocalDate currentDate = LocalDate.now();
        long currentTime = System.currentTimeMillis();

        department.setIsActive(true);
        department.setIsDeleted(false);
        department.setCreatedBy(1L);
        department.setCreatedAt(currentDate);
        department.setUpdatedBy(null);
        department.setUpdatedAt(null);
        department.setSystemDate(currentTime);

        return departmentRepository.save(department);
    }

    // Update department
    @Transactional
    public Department updateDepartment(
            String encodedId, Department department) {

        // Decode the Hashids ID
        Long departmentId = idEncoderService.decode(encodedId);

        // Find existing department
        Department existingDepartment =
                departmentRepository.findById(departmentId)
                        .orElseThrow(() ->
                                new IllegalArgumentException(
                                        "Department not found."));

        // Prevent updating deleted departments
        if (Boolean.TRUE.equals(existingDepartment.getIsDeleted())) {
            throw new IllegalArgumentException(
                    "Department has been deleted.");
        }

        // Validate department name
        if (department.getDepartmentName() == null ||
                department.getDepartmentName().isBlank()) {
            throw new IllegalArgumentException(
                    "Department name is required.");
        }

        String departmentName =
                department.getDepartmentName().trim();

        // Check duplicate name, excluding current department
        if (departmentRepository
                .existsByDepartmentNameAndDepartmentIdNot(
                        departmentName, departmentId)) {

            throw new IllegalArgumentException(
                    "Department already exists.");
        }

        // Update department details
        existingDepartment.setDepartmentName(departmentName);
        existingDepartment.setDescription(
                department.getDescription());

        // Update audit fields
        existingDepartment.setUpdatedBy(1L);
        existingDepartment.setUpdatedAt(LocalDate.now());
        existingDepartment.setSystemDate(
                System.currentTimeMillis());

        return departmentRepository.save(existingDepartment);
    }

    public Department getDepartmentById(String encodedId) {

        Long departmentId = idEncoderService.decode(encodedId);

        Department department = departmentRepository.findById(departmentId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Department not found."));

        if (Boolean.TRUE.equals(department.getIsDeleted())) {
            throw new IllegalArgumentException("Department has been deleted.");
        }

        department.setEncodedId(
                idEncoderService.encode(department.getDepartmentId())
        );

        return department;
    }

    @Transactional
    public void deleteDepartment(String encodedId) {

        Long departmentId = idEncoderService.decode(encodedId);

        Department department = departmentRepository.findById(departmentId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Department not found."));

        if (Boolean.TRUE.equals(department.getIsDeleted())) {
            throw new IllegalArgumentException("Department already deleted.");
        }

        department.setIsDeleted(true);
        department.setUpdatedBy(1L);
        department.setUpdatedAt(LocalDate.now());
        department.setSystemDate(System.currentTimeMillis());

        departmentRepository.save(department);
    }
}
