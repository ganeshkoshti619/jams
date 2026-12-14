
package com.jams.service.admin;

import com.jams.dto.admin.AdminResponse;
import com.jams.entity.admin.Admin;
import com.jams.repository.admin.AdminRepository;
import org.springframework.stereotype.Service;
import com.jams.dto.admin.AdminRequest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import com.jams.dto.admin.AdminUpdateRequest;
import com.jams.service.IdEncoderService;

import java.util.List;

@Service
public class AdminService {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;
    private final IdEncoderService idEncoderService;

    public AdminService(AdminRepository adminRepository,
                        PasswordEncoder passwordEncoder,
                        IdEncoderService idEncoderService) {
        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
        this.idEncoderService = idEncoderService;
    }

    public List<AdminResponse> getAllUsers() {

        return adminRepository.findAll()
                .stream()
                .filter(admin -> !Boolean.TRUE.equals(admin.getIsDeleted()))
                .map(this::mapToResponse)
                .toList();
    }

    private AdminResponse mapToResponse(Admin admin) {
        AdminResponse response = new AdminResponse();

        response.setEncodedId(idEncoderService.encode(admin.getAdminId()));
        response.setUsername(admin.getUsername());
        response.setRole(admin.getRole());
        response.setIsActive(admin.getIsActive());
        response.setCreatedAt(admin.getCreatedAt());

        return response;
    }

    public AdminResponse createUser(AdminRequest request) {

        if (adminRepository.findByUsername(request.getUsername()).isPresent()) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Username already exists"
            );
        }

        Admin admin = new Admin();

        admin.setUsername(request.getUsername());
        admin.setPassword(passwordEncoder.encode(request.getPassword()));
        admin.setRole(request.getRole());

        admin.setIsActive(true);
        admin.setIsDeleted(false);

        admin.setCreatedAt(java.time.LocalDate.now());
        admin.setSystemDate(System.currentTimeMillis());

        Admin savedAdmin = adminRepository.save(admin);

        return mapToResponse(savedAdmin);
    }

    public AdminResponse updateUser(String encodedId, AdminUpdateRequest request) {

        Long adminId = idEncoderService.decode(encodedId);

        Admin admin = adminRepository.findById(adminId)
                .filter(user -> !Boolean.TRUE.equals(user.getIsDeleted()))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                ));

        adminRepository.findByUsername(request.getUsername())
                .filter(existingUser -> !existingUser.getAdminId().equals(adminId))
                .ifPresent(existingUser -> {
                    throw new ResponseStatusException(
                            HttpStatus.CONFLICT,
                            "Username already exists"
                    );
                });

        admin.setUsername(request.getUsername());
        admin.setRole(request.getRole());
        admin.setIsActive(request.getIsActive());

        admin.setUpdatedAt(java.time.LocalDate.now());
        admin.setSystemDate(System.currentTimeMillis());

        Admin updatedAdmin = adminRepository.save(admin);

        return mapToResponse(updatedAdmin);
    }


    public void deleteUser(String encodedId) {
        Long adminId = idEncoderService.decode(encodedId);

        Admin admin = adminRepository.findById(adminId)
                .filter(user -> !Boolean.TRUE.equals(user.getIsDeleted()))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"
                ));

        admin.setIsDeleted(true);
        admin.setUpdatedAt(java.time.LocalDate.now());
        admin.setSystemDate(System.currentTimeMillis());

        adminRepository.save(admin);
    }
}
