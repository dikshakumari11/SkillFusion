package com.skillfusion.service;

import com.skillfusion.model.Rewards;
import com.skillfusion.repository.RewardsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RewardsService {

    @Autowired
    private RewardsRepository rewardsRepository;

    public void awardPoints(Long userId, Integer points, String achievement) {
        Rewards reward = new Rewards(userId, points, null, null, achievement);
        rewardsRepository.save(reward);

        // Check for level up
        checkLevelUp(userId);
    }

    public void awardBadge(Long userId, String badgeName, String achievement) {
        Integer currentLevel = rewardsRepository.getUserLevel(userId);
        Rewards reward = new Rewards(userId, 50, badgeName, currentLevel, achievement);
        rewardsRepository.save(reward);
    }

    public List<Rewards> getUserRewards(Long userId) {
        return rewardsRepository.findByUserId(userId);
    }

    public Integer getUserTotalPoints(Long userId) {
        return rewardsRepository.getTotalPoints(userId);
    }

    public Integer getUserLevel(Long userId) {
        return rewardsRepository.getUserLevel(userId);
    }

    private void checkLevelUp(Long userId) {
        Integer totalPoints = rewardsRepository.getTotalPoints(userId);
        Integer currentLevel = rewardsRepository.getUserLevel(userId);

        // Level thresholds
        int newLevel = calculateLevel(totalPoints);

        if (newLevel > currentLevel) {
            String badgeName = "Level " + newLevel;
            Rewards levelUpReward = new Rewards(
                    userId,
                    100,
                    badgeName,
                    newLevel,
                    "Reached Level " + newLevel);
            rewardsRepository.save(levelUpReward);
        }
    }

    private int calculateLevel(int points) {
        if (points < 100)
            return 1;
        if (points < 250)
            return 2;
        if (points < 500)
            return 3;
        if (points < 1000)
            return 4;
        if (points < 2000)
            return 5;
        return 6 + (points - 2000) / 1000;
    }
}
