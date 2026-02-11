package com.skillfusion.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Feedback {
    private Long id;
    private Long sessionId;
    private Long userId; // Who gave the feedback
    private Long targetUserId; // Who received the feedback
    private Integer rating; // 1-5 stars
    private String comment;
    private LocalDateTime createdAt;
    
    public Feedback(Long sessionId, Long userId, Long targetUserId, Integer rating, String comment) {
        this.sessionId = sessionId;
        this.userId = userId;
        this.targetUserId = targetUserId;
        this.rating = rating;
        this.comment = comment;
        this.createdAt = LocalDateTime.now();
    }
}
