package com.skillfusion.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {
    private Long id;
    private String name;
    private String email;
    private String password;
    private String role; // TEACHER, LEARNER, BOTH
    private String skillsOffered; // JSON string of skills
    private String skillsWanted; // JSON string of skills
    private Double rating;
    private String bio;
    private String availability; // JSON string of time slots
    private Integer totalSessions;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    // Constructor without id (for creation)
    public User(String name, String email, String password, String role, 
                String skillsOffered, String skillsWanted, String bio, String availability) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
        this.skillsOffered = skillsOffered;
        this.skillsWanted = skillsWanted;
        this.bio = bio;
        this.availability = availability;
        this.rating = 0.0;
        this.totalSessions = 0;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }
}
