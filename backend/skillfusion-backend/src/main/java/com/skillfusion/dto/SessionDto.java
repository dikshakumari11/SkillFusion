package com.skillfusion.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SessionDto {
    private Long id;
    private Long teacherId;
    private String teacherName;
    private Long learnerId;
    private String learnerName;
    private Long skillId;
    private String skillName;
    private LocalDateTime scheduledTime;
    private String timeSlot;
    private String proposedSlots;
    private String mode;
    private String status;
    private String declineReason;
    private Integer duration;
    private String meetingLink;
}
