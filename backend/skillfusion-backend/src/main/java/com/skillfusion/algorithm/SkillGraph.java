package com.skillfusion.algorithm;

import java.util.*;

/**
 * Skill Graph for representing relationships between skills
 * Used for BFS/DFS traversal in matching algorithm
 */
public class SkillGraph {
    private Map<String, List<String>> adjacencyList;
    private Map<String, Integer> skillLevels;
    
    public SkillGraph() {
        this.adjacencyList = new HashMap<>();
        this.skillLevels = new HashMap<>();
        buildSkillGraph();
    }
    
    /**
     * Build a graph of related skills
     * This represents skill relationships and prerequisites
     */
    private void buildSkillGraph() {
        // Programming skills
        addEdge("Java", "Spring Boot");
        addEdge("Java", "Kotlin");
        addEdge("JavaScript", "React");
        addEdge("JavaScript", "Node.js");
        addEdge("JavaScript", "TypeScript");
        addEdge("Python", "Django");
        addEdge("Python", "Flask");
        addEdge("Python", "Machine Learning");
        
        // Design skills
        addEdge("UI Design", "UX Design");
        addEdge("Graphic Design", "UI Design");
        addEdge("Figma", "UI Design");
        
        // Data skills
        addEdge("SQL", "Database Design");
        addEdge("SQL", "MySQL");
        addEdge("SQL", "PostgreSQL");
        
        // Set skill levels (complexity)
        skillLevels.put("HTML", 1);
        skillLevels.put("CSS", 1);
        skillLevels.put("JavaScript", 2);
        skillLevels.put("React", 3);
        skillLevels.put("Node.js", 3);
        skillLevels.put("Java", 2);
        skillLevels.put("Spring Boot", 4);
        skillLevels.put("Python", 2);
        skillLevels.put("Machine Learning", 5);
        skillLevels.put("SQL", 2);
        skillLevels.put("Database Design", 4);
    }
    
    public void addEdge(String skill1, String skill2) {
        adjacencyList.computeIfAbsent(skill1, k -> new ArrayList<>()).add(skill2);
        adjacencyList.computeIfAbsent(skill2, k -> new ArrayList<>()).add(skill1);
    }
    
    /**
     * BFS to find related skills within a given depth
     */
    public Set<String> findRelatedSkills(String skill, int maxDepth) {
        Set<String> relatedSkills = new HashSet<>();
        if (!adjacencyList.containsKey(skill)) {
            return relatedSkills;
        }
        
        Queue<String> queue = new LinkedList<>();
        Map<String, Integer> depths = new HashMap<>();
        
        queue.offer(skill);
        depths.put(skill, 0);
        relatedSkills.add(skill);
        
        while (!queue.isEmpty()) {
            String current = queue.poll();
            int currentDepth = depths.get(current);
            
            if (currentDepth >= maxDepth) {
                continue;
            }
            
            List<String> neighbors = adjacencyList.getOrDefault(current, new ArrayList<>());
            for (String neighbor : neighbors) {
                if (!depths.containsKey(neighbor)) {
                    depths.put(neighbor, currentDepth + 1);
                    queue.offer(neighbor);
                    relatedSkills.add(neighbor);
                }
            }
        }
        
        return relatedSkills;
    }
    
    /**
     * DFS to calculate skill path distance
     */
    public int getSkillDistance(String skill1, String skill2) {
        if (!adjacencyList.containsKey(skill1) || !adjacencyList.containsKey(skill2)) {
            return Integer.MAX_VALUE;
        }
        
        Set<String> visited = new HashSet<>();
        return dfs(skill1, skill2, visited, 0);
    }
    
    private int dfs(String current, String target, Set<String> visited, int distance) {
        if (current.equals(target)) {
            return distance;
        }
        
        visited.add(current);
        int minDistance = Integer.MAX_VALUE;
        
        List<String> neighbors = adjacencyList.getOrDefault(current, new ArrayList<>());
        for (String neighbor : neighbors) {
            if (!visited.contains(neighbor)) {
                int dist = dfs(neighbor, target, visited, distance + 1);
                minDistance = Math.min(minDistance, dist);
            }
        }
        
        return minDistance;
    }
    
    public int getSkillLevel(String skill) {
        return skillLevels.getOrDefault(skill, 2); // Default to intermediate
    }
}
