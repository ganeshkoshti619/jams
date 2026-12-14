
package com.jams.dto.admin;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class AdminUpdateRequest {

    @NotBlank(message = "Username is required")
    @Size(min = 3, max = 100, message = "Username must be between 3 and 100 characters")
    private String username;

    @NotBlank(message = "Role is required")
    @Pattern(
        regexp = "ADMIN|RECRUITER|HR_MANAGER",
        message = "Invalid role. Allowed roles: ADMIN, RECRUITER, HR_MANAGER"
    )
    private String role;

    private Boolean isActive;
}
