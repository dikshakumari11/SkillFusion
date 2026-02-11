package com.skillfusion.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.validation.constraints.NotNull;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MatchRequest {
    @NotNull(message = "User ID is required")
    private Long userId;
    
    @NotNull(message = "Skill is required")
    private String skill;
    
    private String proficiency; // Beginner, Intermediate, Advanced
    private String timing; // Morning, Afternoon, Evening, Night
    private Integer maxResults = 10;
}
