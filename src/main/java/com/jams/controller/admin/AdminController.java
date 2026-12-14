
package com.jams.controller.admin;

import com.jams.dto.admin.AdminResponse;
import com.jams.service.admin.AdminService;
import com.jams.dto.admin.AdminRequest;
import jakarta.validation.Valid;
import com.jams.dto.admin.AdminUpdateRequest;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping
    public List<AdminResponse> getAllUsers() {
        return adminService.getAllUsers();
    }

    @PostMapping
    public AdminResponse createUser(@Valid @RequestBody AdminRequest request) {
        return adminService.createUser(request);
    }

    @PutMapping("/{encodedId}")
    public AdminResponse updateUser(
            @PathVariable String encodedId,
            @Valid @RequestBody AdminUpdateRequest request) {
        return adminService.updateUser(encodedId, request);
    }

    @DeleteMapping("/{encodedId}")
    public void deleteUser(@PathVariable String encodedId) {
        adminService.deleteUser(encodedId);
    }
}
