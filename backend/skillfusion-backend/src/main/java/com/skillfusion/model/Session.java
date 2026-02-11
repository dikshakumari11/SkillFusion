package com.skillfusion.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Session {
    private Long id;
    private Long teacherId;
    private Long learnerId;
    private Long skillId;
    private LocalDateTime scheduledTime;
    private String timeSlot; // e.g., "10:00 AM - 11:00 AM"
    private String proposedSlots; // JSON array of proposed slots
    private String mode; // VIDEO, CHAT, IN_PERSON
    private String status; // PENDING, ACCEPTED, CONFIRMED, DECLINED, COMPLETED, CANCELLED
    private String declineReason;
    private Integer duration; // in minutes
    private String meetingLink;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Constructor without id
    public Session(Long teacherId, Long learnerId, Long skillId, LocalDateTime scheduledTime,
            String mode, String status, Integer duration, String meetingLink) {
        this.teacherId = teacherId;
        this.learnerId = learnerId;
        this.skillId = skillId;
        this.scheduledTime = scheduledTime;
        this.mode = mode;
        this.status = status;
        this.duration = duration;
        this.meetingLink = meetingLink;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }
}
