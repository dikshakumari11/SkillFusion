package com.skillfusion.algorithm;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserMatch implements Comparable<UserMatch> {
    private Long userId;
    private String userName;
    private Double matchScore;
    private String skillName;
    private String proficiency;
    private Double rating;
    private String availability;
    private Integer totalSessions;
    
    @Override
    public int compareTo(UserMatch other) {
        // Higher scores come first (descending order)
        return Double.compare(other.matchScore, this.matchScore);
    }
}
