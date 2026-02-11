package com.skillfusion.controller;

import com.skillfusion.dto.FeedbackDto;
import com.skillfusion.service.FeedbackService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "*")
public class FeedbackController {
    
    @Autowired
    private FeedbackService feedbackService;
    
    @PostMapping
    public ResponseEntity<FeedbackDto> createFeedback(@Valid @RequestBody FeedbackDto dto) {
        try {
            FeedbackDto created = feedbackService.createFeedback(dto);
            return ResponseEntity.ok(created);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<FeedbackDto>> getUserFeedback(@PathVariable Long userId) {
        List<FeedbackDto> feedback = feedbackService.getUserFeedback(userId);
        return ResponseEntity.ok(feedback);
    }
    
    @GetMapping("/user/{userId}/rating")
    public ResponseEntity<Double> getUserRating(@PathVariable Long userId) {
        Double rating = feedbackService.getUserRating(userId);
        return ResponseEntity.ok(rating);
    }
}
