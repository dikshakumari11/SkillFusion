package com.skillfusion.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Skill {
    private Long id;
    private String name;
    private String category; // Programming, Design, Business, Language, etc.
    private String difficulty; // Beginner, Intermediate, Advanced
    private String description;
    
    public Skill(String name, String category, String difficulty, String description) {
        this.name = name;
        this.category = category;
        this.difficulty = difficulty;
        this.description = description;
    }
}
