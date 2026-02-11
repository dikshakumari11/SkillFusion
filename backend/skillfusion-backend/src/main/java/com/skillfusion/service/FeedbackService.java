package com.skillfusion.service;

import com.skillfusion.dto.FeedbackDto;
import com.skillfusion.model.Feedback;
import com.skillfusion.repository.FeedbackRepository;
import com.skillfusion.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class FeedbackService {

    @Autowired
    private FeedbackRepository feedbackRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RewardsService rewardsService;

    public FeedbackDto createFeedback(FeedbackDto dto) {
        // Check if feedback already exists
        if (feedbackRepository.existsBySessionIdAndUserId(dto.getSessionId(), dto.getUserId())) {
            throw new RuntimeException("Feedback already submitted for this session");
        }

        Feedback feedback = new Feedback(
                dto.getSessionId(),
                dto.getUserId(),
                dto.getTargetUserId(),
                dto.getRating(),
                dto.getComment());

        feedback = feedbackRepository.save(feedback);

        // Update target user's rating
        updateUserRating(dto.getTargetUserId());

        // Award points to both users
        rewardsService.awardPoints(dto.getUserId(), 5, "Provided feedback");
        rewardsService.awardPoints(dto.getTargetUserId(), 10, "Received feedback");

        dto.setId(feedback.getId());
        return dto;
    }

    public List<FeedbackDto> getUserFeedback(Long userId) {
        return feedbackRepository.findByTargetUserId(userId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public Double getUserRating(Long userId) {
        return feedbackRepository.getAverageRating(userId);
    }

    private void updateUserRating(Long userId) {
        Double avgRating = feedbackRepository.getAverageRating(userId);
        userRepository.updateRating(userId, avgRating);
    }

    private FeedbackDto convertToDto(Feedback feedback) {
        return new FeedbackDto(
                feedback.getId(),
                feedback.getSessionId(),
                feedback.getUserId(),
                feedback.getTargetUserId(),
                feedback.getRating(),
                feedback.getComment());
    }
}
