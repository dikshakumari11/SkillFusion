package com.skillfusion.service;

import com.skillfusion.dto.SessionDto;
import com.skillfusion.model.Session;
import com.skillfusion.model.User;
import com.skillfusion.model.Skill;
import com.skillfusion.repository.SessionRepository;
import com.skillfusion.repository.UserRepository;
import com.skillfusion.repository.SkillRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class SessionService {

    @Autowired
    private SessionRepository sessionRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SkillRepository skillRepository;

    public SessionDto createSession(Session session) {
        // Validate users exist
        userRepository.findById(session.getTeacherId())
                .orElseThrow(() -> new RuntimeException("Teacher not found"));
        userRepository.findById(session.getLearnerId())
                .orElseThrow(() -> new RuntimeException("Learner not found"));

        // Set initial status to PENDING
        if (session.getStatus() == null) {
            session.setStatus("PENDING");
        }

        // Generate meeting link
        if (session.getMeetingLink() == null || session.getMeetingLink().isEmpty()) {
            session.setMeetingLink("https://meet.skillfusion.com/" + UUID.randomUUID().toString());
        }

        session = sessionRepository.save(session);
        return convertToDto(session);
    }

    public List<SessionDto> getUserSessions(Long userId) {
        return sessionRepository.findByUserId(userId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public List<SessionDto> getUpcomingSessions(Long userId) {
        return sessionRepository.findUpcomingSessions(userId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public List<SessionDto> getMentorPendingSessions(Long mentorId) {
        return sessionRepository.findPendingByMentorId(mentorId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public List<SessionDto> getLearnerAcceptedSessions(Long learnerId) {
        return sessionRepository.findAcceptedByLearnerId(learnerId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public SessionDto acceptSession(Long sessionId, String proposedSlots) {
        Session session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found"));

        if (!"PENDING".equals(session.getStatus())) {
            throw new RuntimeException("Session is not in pending status");
        }

        session = sessionRepository.acceptSession(sessionId, proposedSlots);
        return convertToDto(session);
    }

    public SessionDto declineSession(Long sessionId, String reason) {
        Session session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found"));

        if (!"PENDING".equals(session.getStatus())) {
            throw new RuntimeException("Session is not in pending status");
        }

        session = sessionRepository.declineSession(sessionId, reason);
        return convertToDto(session);
    }

    public SessionDto confirmTimeSlot(Long sessionId, String timeSlot, LocalDateTime scheduledTime) {
        Session session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found"));

        if (!"ACCEPTED".equals(session.getStatus())) {
            throw new RuntimeException("Session must be accepted before confirming time slot");
        }

        session = sessionRepository.confirmTimeSlot(sessionId, timeSlot, scheduledTime);
        return convertToDto(session);
    }

    public SessionDto updateSessionStatus(Long sessionId, String status) {
        Session session = sessionRepository.updateStatus(sessionId, status);
        if (session == null) {
            throw new RuntimeException("Session not found");
        }

        // If completed, increment session count
        if ("COMPLETED".equals(status)) {
            userRepository.incrementSessionCount(session.getTeacherId());
            userRepository.incrementSessionCount(session.getLearnerId());
        }

        return convertToDto(session);
    }

    public SessionDto rescheduleSession(Long sessionId, LocalDateTime newTime) {
        Session session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found"));

        session.setScheduledTime(newTime);
        session = sessionRepository.update(session);

        return convertToDto(session);
    }

    public void cancelSession(Long sessionId) {
        sessionRepository.updateStatus(sessionId, "CANCELLED");
    }

    private SessionDto convertToDto(Session session) {
        User teacher = userRepository.findById(session.getTeacherId()).orElse(null);
        User learner = userRepository.findById(session.getLearnerId()).orElse(null);
        Skill skill = skillRepository.findById(session.getSkillId()).orElse(null);

        SessionDto dto = new SessionDto();
        dto.setId(session.getId());
        dto.setTeacherId(session.getTeacherId());
        dto.setTeacherName(teacher != null ? teacher.getName() : "Unknown");
        dto.setLearnerId(session.getLearnerId());
        dto.setLearnerName(learner != null ? learner.getName() : "Unknown");
        dto.setSkillId(session.getSkillId());
        dto.setSkillName(skill != null ? skill.getName() : "Unknown");
        dto.setScheduledTime(session.getScheduledTime());
        dto.setTimeSlot(session.getTimeSlot());
        dto.setProposedSlots(session.getProposedSlots());
        dto.setMode(session.getMode());
        dto.setStatus(session.getStatus());
        dto.setDeclineReason(session.getDeclineReason());
        dto.setDuration(session.getDuration());
        dto.setMeetingLink(session.getMeetingLink());
        return dto;
    }
}
