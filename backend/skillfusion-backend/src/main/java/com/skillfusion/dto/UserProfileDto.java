package com.skillfusion.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserProfileDto {
    private Long id;
    private String name;
    private String email;
    private String role;
    private String skillsOffered;
    private String skillsWanted;
    private Double rating;
    private String bio;
    private String availability;
    private Integer totalSessions;
}
