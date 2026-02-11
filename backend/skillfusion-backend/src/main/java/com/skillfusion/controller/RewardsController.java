package com.skillfusion.controller;

import com.skillfusion.model.Rewards;
import com.skillfusion.service.RewardsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/rewards")
@CrossOrigin(origins = "*")
public class RewardsController {
    
    @Autowired
    private RewardsService rewardsService;
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Rewards>> getUserRewards(@PathVariable Long userId) {
        List<Rewards> rewards = rewardsService.getUserRewards(userId);
        return ResponseEntity.ok(rewards);
    }
    
    @GetMapping("/user/{userId}/summary")
    public ResponseEntity<Map<String, Object>> getUserSummary(@PathVariable Long userId) {
        Map<String, Object> summary = new HashMap<>();
        summary.put("totalPoints", rewardsService.getUserTotalPoints(userId));
        summary.put("level", rewardsService.getUserLevel(userId));
        summary.put("rewards", rewardsService.getUserRewards(userId));
        return ResponseEntity.ok(summary);
    }
    
    @PostMapping("/user/{userId}/badge")
    public ResponseEntity<Void> awardBadge(@PathVariable Long userId, 
                                           @RequestBody Map<String, String> body) {
        String badgeName = body.get("badgeName");
        String achievement = body.get("achievement");
        rewardsService.awardBadge(userId, badgeName, achievement);
        return ResponseEntity.ok().build();
    }
}
