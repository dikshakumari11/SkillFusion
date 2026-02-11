package com.skillfusion.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class EmailService {

    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);

    @Autowired
    private JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    @Value("${app.frontend-url}")
    private String frontendUrl;

    public void sendPasswordResetEmail(String toEmail, String token) {
        try {
            String resetLink = frontendUrl + "/reset-password?token=" + token;

            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(toEmail);
            message.setSubject("SkillFusion - Password Reset Request");
            message.setText(
                    "Hello,\n\n" +
                            "You have requested to reset your password on SkillFusion.\n\n" +
                            "Click the link below to reset your password:\n" +
                            resetLink + "\n\n" +
                            "This link will expire in 15 minutes.\n\n" +
                            "If you did not request a password reset, please ignore this email.\n\n" +
                            "Best regards,\n" +
                            "The SkillFusion Team");

            mailSender.send(message);
            logger.info("Password reset email sent to: {}", toEmail);
        } catch (Exception e) {
            logger.error("Failed to send password reset email to: {}", toEmail, e);
            throw new RuntimeException("Failed to send password reset email. Please try again later.");
        }
    }

    public void sendPasswordResetSuccessEmail(String toEmail) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(toEmail);
            message.setSubject("SkillFusion - Password Reset Successful");
            message.setText(
                    "Hello,\n\n" +
                            "Your password has been successfully reset.\n\n" +
                            "If you did not make this change, please contact our support team immediately.\n\n" +
                            "Best regards,\n" +
                            "The SkillFusion Team");

            mailSender.send(message);
            logger.info("Password reset success email sent to: {}", toEmail);
        } catch (Exception e) {
            logger.warn("Failed to send password reset success email to: {}", toEmail, e);
            // Don't throw - this is a non-critical notification
        }
    }
}
