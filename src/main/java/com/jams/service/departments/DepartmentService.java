package com.jams.service.departments;

import com.jams.entity.departments.Department;
import com.jams.repository.departments.DepartmentRepository;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;
import org.springframework.stereotype.Service;

@Service 
public class DepartmentService {
    private final DepartmentRepository departmentRepository;

    public DepartmentService(DepartmentRepository departmentRepository){
        this.departmentRepository = departmentRepository;
    }

    public List<Department> getAllDepartments() {
        return departmentRepository.findAll();
    }

     @Transactional 
    public Department createDepartment(Department department) {

        if(department.getDepartmentName() == null || department.getDepartmentName().isEmpty()) {
            throw new IllegalArgumentException("Department name is required");
        }

        department.setDepartmentName(department.getDepartmentName().trim());

        if(departmentRepository.existsByDepartmentName(department.getDepartmentName())){
            throw new IllegalArgumentException("Department already exists.");
        }
        long currentTime = System.currentTimeMillis();
        LocalDate currentDate = LocalDate.now();
        department.setIsActive(true);
        department.setCreatedBy(1L);
        department.setCreatedAt(currentDate);
        department.setUpdatedBy(null);
        department.setUpdatedAt(null);
        department.setSystemDate(currentTime);

        return departmentRepository.save(department);
    }
}
