package com.skillfusion;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class SkillFusionApplication {
    public static void main(String[] args) {
        SpringApplication.run(SkillFusionApplication.class, args);
        System.out.println("✅ SkillFusion Backend is running on http://localhost:8080");
    }
}
