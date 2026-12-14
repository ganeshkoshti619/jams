
package com.jams.dto.admin;

import lombok.Data;

import java.time.LocalDate;

@Data
public class AdminResponse {
private String encodedId;
private String username;
private String role;
private Boolean isActive;
private LocalDate createdAt;
}
