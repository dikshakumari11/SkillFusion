package com.skillfusion.service;

import com.skillfusion.dto.UserProfileDto;
import com.skillfusion.model.User;
import com.skillfusion.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public UserProfileDto getUserProfile(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return convertToDto(user);
    }

    public UserProfileDto updateProfile(Long userId, UserProfileDto dto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setName(dto.getName());
        user.setSkillsOffered(dto.getSkillsOffered());
        user.setSkillsWanted(dto.getSkillsWanted());
        user.setBio(dto.getBio());
        user.setAvailability(dto.getAvailability());

        user = userRepository.update(user);
        return convertToDto(user);
    }

    public List<UserProfileDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    private UserProfileDto convertToDto(User user) {
        return new UserProfileDto(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole(),
                user.getSkillsOffered(),
                user.getSkillsWanted(),
                user.getRating(),
                user.getBio(),
                user.getAvailability(),
                user.getTotalSessions());
    }
}
