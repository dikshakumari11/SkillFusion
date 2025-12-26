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

        return new SessionDto(
                session.getId(),
                session.getTeacherId(),
                teacher != null ? teacher.getName() : "Unknown",
                session.getLearnerId(),
                learner != null ? learner.getName() : "Unknown",
                session.getSkillId(),
                skill != null ? skill.getName() : "Unknown",
                session.getScheduledTime(),
                session.getMode(),
                session.getStatus(),
                session.getDuration(),
                session.getMeetingLink());
    }
}
