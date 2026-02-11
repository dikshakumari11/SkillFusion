package com.skillfusion.algorithm;

import com.skillfusion.model.User;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.stream.Collectors;

/**
 * Smart Matching Engine using Data Structures and Algorithms:
 * - Priority Queue for ranking matches
 * - Graph Traversal (BFS/DFS) for skill relationships
 * - Sorting algorithms for final ordering
 * - Weight-based scoring system
 */
@Component
public class MatchingEngine {
    
    private SkillGraph skillGraph;
    
    public MatchingEngine() {
        this.skillGraph = new SkillGraph();
    }
    
    /**
     * Main matching algorithm
     * Uses Priority Queue to maintain top matches
     */
    public List<UserMatch> findMatches(User requestingUser, String targetSkill, 
                                       String proficiency, String timing, 
                                       List<User> candidateUsers, int maxResults) {
        
        // Priority Queue to keep best matches (max heap by score)
        PriorityQueue<UserMatch> matchQueue = new PriorityQueue<>();
        
        // Find related skills using BFS
        Set<String> relatedSkills = skillGraph.findRelatedSkills(targetSkill, 2);
        
        for (User candidate : candidateUsers) {
            // Skip self
            if (candidate.getId().equals(requestingUser.getId())) {
                continue;
            }
            
            // Calculate match score
            double score = calculateMatchScore(
                requestingUser, 
                candidate, 
                targetSkill, 
                relatedSkills,
                proficiency, 
                timing
            );
            
            if (score > 0) {
                UserMatch match = new UserMatch(
                    candidate.getId(),
                    candidate.getName(),
                    score,
                    targetSkill,
                    proficiency,
                    candidate.getRating(),
                    candidate.getAvailability(),
                    candidate.getTotalSessions()
                );
                
                matchQueue.offer(match);
            }
        }
        
        // Extract top matches and sort
        List<UserMatch> topMatches = new ArrayList<>();
        int count = 0;
        while (!matchQueue.isEmpty() && count < maxResults) {
            topMatches.add(matchQueue.poll());
            count++;
        }
        
        // Additional sorting by multiple criteria using Comparator
        topMatches.sort(Comparator
            .comparing(UserMatch::getMatchScore).reversed()
            .thenComparing(UserMatch::getRating).reversed()
            .thenComparing(UserMatch::getTotalSessions).reversed()
        );
        
        return topMatches;
    }
    
    /**
     * Calculate weighted match score
     * Weights:
     * - Skill match: 40%
     * - Rating: 25%
     * - Availability: 20%
     * - Experience (sessions): 15%
     */
    private double calculateMatchScore(User requestingUser, User candidate, 
                                       String targetSkill, Set<String> relatedSkills,
                                       String proficiency, String timing) {
        double score = 0.0;
        
        // 1. Skill Match Score (40 points max)
        double skillScore = calculateSkillScore(candidate, targetSkill, relatedSkills);
        score += skillScore * 0.40;
        
        // 2. Rating Score (25 points max)
        double ratingScore = (candidate.getRating() != null ? candidate.getRating() : 0.0) * 5.0;
        score += ratingScore * 0.25;
        
        // 3. Availability Score (20 points max)
        double availabilityScore = calculateAvailabilityScore(candidate.getAvailability(), timing);
        score += availabilityScore * 0.20;
        
        // 4. Experience Score (15 points max)
        double experienceScore = Math.min(candidate.getTotalSessions() != null ? 
                                         candidate.getTotalSessions() : 0, 20) / 20.0 * 100;
        score += experienceScore * 0.15;
        
        // 5. Proficiency match bonus
        if (proficiency != null && !proficiency.isEmpty()) {
            score += calculateProficiencyBonus(candidate, proficiency);
        }
        
        return score;
    }
    
    /**
     * Calculate skill matching score using skill graph
     */
    private double calculateSkillScore(User candidate, String targetSkill, Set<String> relatedSkills) {
        if (candidate.getSkillsOffered() == null || candidate.getSkillsOffered().isEmpty()) {
            return 0.0;
        }
        
        String[] offeredSkills = parseSkills(candidate.getSkillsOffered());
        double maxScore = 0.0;
        
        for (String skill : offeredSkills) {
            if (skill.equalsIgnoreCase(targetSkill)) {
                // Exact match
                maxScore = Math.max(maxScore, 100.0);
            } else if (containsSkill(relatedSkills, skill)) {
                // Related skill using graph distance (DFS)
                int distance = skillGraph.getSkillDistance(targetSkill, skill);
                if (distance < Integer.MAX_VALUE) {
                    // Closer skills get higher scores
                    double relatedScore = 100.0 / (distance + 1);
                    maxScore = Math.max(maxScore, relatedScore);
                }
            } else if (skill.toLowerCase().contains(targetSkill.toLowerCase()) || 
                       targetSkill.toLowerCase().contains(skill.toLowerCase())) {
                // Partial match
                maxScore = Math.max(maxScore, 60.0);
            }
        }
        
        return maxScore;
    }
    
    /**
     * Calculate availability score based on time matching
     */
    private double calculateAvailabilityScore(String availability, String requestedTiming) {
        if (availability == null || availability.isEmpty() || 
            requestedTiming == null || requestedTiming.isEmpty()) {
            return 50.0; // Default middle score
        }
        
        String availLower = availability.toLowerCase();
        String timingLower = requestedTiming.toLowerCase();
        
        // Check for exact or partial match
        if (availLower.contains(timingLower)) {
            return 100.0;
        } else if (availLower.contains("flexible") || availLower.contains("any")) {
            return 90.0;
        } else {
            // Check for overlapping time periods
            String[] availSlots = availLower.split(",");
            for (String slot : availSlots) {
                if (slot.trim().contains(timingLower)) {
                    return 80.0;
                }
            }
        }
        
        return 30.0; // Low score for no match
    }
    
    /**
     * Calculate proficiency bonus
     */
    private double calculateProficiencyBonus(User candidate, String requestedProficiency) {
        // Bonus points if candidate's experience matches requested proficiency
        int sessions = candidate.getTotalSessions() != null ? candidate.getTotalSessions() : 0;
        
        if (requestedProficiency.equalsIgnoreCase("beginner")) {
            return sessions >= 5 ? 10.0 : 5.0;
        } else if (requestedProficiency.equalsIgnoreCase("intermediate")) {
            return sessions >= 15 ? 10.0 : 5.0;
        } else if (requestedProficiency.equalsIgnoreCase("advanced")) {
            return sessions >= 30 ? 15.0 : 5.0;
        }
        
        return 5.0;
    }
    
    /**
     * Helper: Parse skills from JSON string
     * Simplified parsing - in production, use JSON library
     */
    private String[] parseSkills(String skillsJson) {
        if (skillsJson == null || skillsJson.isEmpty()) {
            return new String[0];
        }
        
        // Remove JSON brackets and quotes, then split
        String cleaned = skillsJson.replaceAll("[\\[\\]\"]", "");
        return cleaned.split(",");
    }
    
    /**
     * Helper: Check if skill exists in set (case-insensitive)
     */
    private boolean containsSkill(Set<String> skills, String skill) {
        return skills.stream()
                .anyMatch(s -> s.equalsIgnoreCase(skill.trim()));
    }
}
