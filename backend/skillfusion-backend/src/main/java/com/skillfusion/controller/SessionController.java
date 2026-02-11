package com.skillfusion.controller;

import com.skillfusion.dto.SessionDto;
import com.skillfusion.model.Session;
import com.skillfusion.service.SessionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/sessions")
@CrossOrigin(origins = "*")
public class SessionController {

    @Autowired
    private SessionService sessionService;

    @PostMapping
    public ResponseEntity<?> createSession(@RequestBody Session session) {
        try {
            SessionDto created = sessionService.createSession(session);
            return ResponseEntity.ok(created);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<SessionDto>> getUserSessions(@PathVariable Long userId) {
        List<SessionDto> sessions = sessionService.getUserSessions(userId);
        return ResponseEntity.ok(sessions);
    }

    @GetMapping("/user/{userId}/upcoming")
    public ResponseEntity<List<SessionDto>> getUpcomingSessions(@PathVariable Long userId) {
        List<SessionDto> sessions = sessionService.getUpcomingSessions(userId);
        return ResponseEntity.ok(sessions);
    }

    @GetMapping("/mentor/{mentorId}/pending")
    public ResponseEntity<List<SessionDto>> getMentorPendingSessions(@PathVariable Long mentorId) {
        List<SessionDto> sessions = sessionService.getMentorPendingSessions(mentorId);
        return ResponseEntity.ok(sessions);
    }

    @GetMapping("/learner/{learnerId}/accepted")
    public ResponseEntity<List<SessionDto>> getLearnerAcceptedSessions(@PathVariable Long learnerId) {
        List<SessionDto> sessions = sessionService.getLearnerAcceptedSessions(learnerId);
        return ResponseEntity.ok(sessions);
    }

    @PostMapping("/{id}/accept")
    public ResponseEntity<?> acceptSession(@PathVariable Long id, @RequestBody Map<String, String> body) {
        try {
            String proposedSlots = body.get("proposedSlots");
            SessionDto updated = sessionService.acceptSession(id, proposedSlots);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    @PostMapping("/{id}/decline")
    public ResponseEntity<?> declineSession(@PathVariable Long id, @RequestBody Map<String, String> body) {
        try {
            String reason = body.get("reason");
            SessionDto updated = sessionService.declineSession(id, reason);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    @PostMapping("/{id}/confirm-slot")
    public ResponseEntity<?> confirmTimeSlot(@PathVariable Long id, @RequestBody Map<String, String> body) {
        try {
            String timeSlot = body.get("timeSlot");
            LocalDateTime scheduledTime = LocalDateTime.parse(body.get("scheduledTime"));
            SessionDto updated = sessionService.confirmTimeSlot(id, timeSlot, scheduledTime);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        try {
            String status = body.get("status");
            SessionDto updated = sessionService.updateSessionStatus(id, status);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    @PutMapping("/{id}/reschedule")
    public ResponseEntity<?> reschedule(@PathVariable Long id, @RequestBody Map<String, String> body) {
        try {
            LocalDateTime newTime = LocalDateTime.parse(body.get("scheduledTime"));
            SessionDto updated = sessionService.rescheduleSession(id, newTime);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> cancelSession(@PathVariable Long id) {
        try {
            sessionService.cancelSession(id);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Session cancelled successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }
}
