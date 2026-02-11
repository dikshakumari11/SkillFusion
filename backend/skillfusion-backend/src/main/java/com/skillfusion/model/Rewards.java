package com.skillfusion.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Rewards {
    private Long id;
    private Long userId;
    private Integer points;
    private String badgeName;
    private Integer level;
    private String achievement; // Description of what was achieved
    private LocalDateTime earnedAt;
    
    public Rewards(Long userId, Integer points, String badgeName, Integer level, String achievement) {
        this.userId = userId;
        this.points = points;
        this.badgeName = badgeName;
        this.level = level;
        this.achievement = achievement;
        this.earnedAt = LocalDateTime.now();
    }
}
