package com.skillfusion.service;

import com.skillfusion.dto.LoginRequest;
import com.skillfusion.dto.SignupRequest;
import com.skillfusion.dto.AuthResponse;
import com.skillfusion.model.User;
import com.skillfusion.model.PasswordResetToken;
import com.skillfusion.repository.UserRepository;
import com.skillfusion.repository.PasswordResetRepository;
import com.skillfusion.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordResetRepository passwordResetRepository;

    @Autowired
    private EmailService emailService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    @Value("${app.reset-token-expiry-minutes:15}")
    private int resetTokenExpiryMinutes;

    public AuthResponse signup(SignupRequest request) {
        // Check if email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        // Create new user
        User user = new User(
                request.getName(),
                request.getEmail(),
                passwordEncoder.encode(request.getPassword()),
                request.getRole(),
                request.getSkillsOffered() != null ? request.getSkillsOffered() : "[]",
                request.getSkillsWanted() != null ? request.getSkillsWanted() : "[]",
                request.getBio(),
                request.getAvailability());

        user = userRepository.save(user);

        // Generate JWT token
        String token = jwtUtil.generateToken(user.getEmail(), user.getId(), user.getRole());

        return new AuthResponse(token, user.getId(), user.getName(), user.getEmail(), user.getRole());
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtUtil.generateToken(user.getEmail(), user.getId(), user.getRole());

        return new AuthResponse(token, user.getId(), user.getName(), user.getEmail(), user.getRole());
    }

    public void forgotPassword(String email) {
        // Verify email exists
        if (!userRepository.existsByEmail(email)) {
            throw new RuntimeException("No account found with this email address");
        }

        // Delete any existing tokens for this email
        passwordResetRepository.deleteByEmail(email);

        // Generate new token
        String token = UUID.randomUUID().toString();
        LocalDateTime expiryTime = LocalDateTime.now().plusMinutes(resetTokenExpiryMinutes);

        PasswordResetToken resetToken = new PasswordResetToken(email, token, expiryTime);
        passwordResetRepository.save(resetToken);

        // Send reset email
        emailService.sendPasswordResetEmail(email, token);
    }

    public void resetPassword(String token, String newPassword) {
        // Find and validate token
        PasswordResetToken resetToken = passwordResetRepository.findByToken(token)
                .orElseThrow(() -> new RuntimeException("Invalid or expired reset token"));

        if (resetToken.isExpired()) {
            throw new RuntimeException("Reset token has expired. Please request a new one.");
        }

        if (resetToken.getUsed()) {
            throw new RuntimeException("This reset link has already been used");
        }

        // Find user and update password
        User user = userRepository.findByEmail(resetToken.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Update password in database
        updateUserPassword(user.getId(), passwordEncoder.encode(newPassword));

        // Mark token as used
        passwordResetRepository.markAsUsed(resetToken.getId());

        // Send confirmation email
        emailService.sendPasswordResetSuccessEmail(user.getEmail());
    }

    public boolean validateResetToken(String token) {
        return passwordResetRepository.findByToken(token)
                .map(t -> !t.isExpired() && !t.getUsed())
                .orElse(false);
    }

    private void updateUserPassword(Long userId, String encodedPassword) {
        userRepository.updatePassword(userId, encodedPassword);
    }
}
