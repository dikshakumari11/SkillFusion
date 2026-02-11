package com.skillfusion.service;

import com.skillfusion.algorithm.MatchingEngine;
import com.skillfusion.algorithm.UserMatch;
import com.skillfusion.dto.MatchRequest;
import com.skillfusion.model.User;
import com.skillfusion.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MatchingService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MatchingEngine matchingEngine;

    public List<UserMatch> findMatches(MatchRequest request) {
        User requestingUser = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Get all users who could be potential matches (teachers or both)
        List<User> candidates = userRepository.findAll();

        return matchingEngine.findMatches(
                requestingUser,
                request.getSkill(),
                request.getProficiency(),
                request.getTiming(),
                candidates,
                request.getMaxResults());
    }
}
