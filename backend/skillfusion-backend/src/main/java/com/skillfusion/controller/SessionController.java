package com.skillfusion.controller;

import com.skillfusion.dto.SessionDto;
import com.skillfusion.model.Session;
import com.skillfusion.service.SessionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/sessions")
@CrossOrigin(origins = "*")
public class SessionController {

    @Autowired
    private SessionService sessionService;

    @PostMapping
    public ResponseEntity<SessionDto> createSession(@RequestBody Session session) {
        try {
            SessionDto created = sessionService.createSession(session);
            return ResponseEntity.ok(created);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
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

    @PutMapping("/{id}/status")
    public ResponseEntity<SessionDto> updateStatus(@PathVariable Long id,
            @RequestBody Map<String, String> body) {
        try {
            String status = body.get("status");
            SessionDto updated = sessionService.updateSessionStatus(id, status);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/{id}/reschedule")
    public ResponseEntity<SessionDto> reschedule(@PathVariable Long id,
            @RequestBody Map<String, String> body) {
        try {
            LocalDateTime newTime = LocalDateTime.parse(body.get("scheduledTime"));
            SessionDto updated = sessionService.rescheduleSession(id, newTime);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> cancelSession(@PathVariable Long id) {
        try {
            sessionService.cancelSession(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
