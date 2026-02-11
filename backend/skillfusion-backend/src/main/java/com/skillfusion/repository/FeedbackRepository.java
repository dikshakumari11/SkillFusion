package com.skillfusion.repository;

import com.skillfusion.model.Feedback;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

import java.sql.PreparedStatement;
import java.sql.Statement;
import java.util.List;
import java.util.Optional;

@Repository
public class FeedbackRepository {
    
    @Autowired
    private JdbcTemplate jdbcTemplate;
    
    private RowMapper<Feedback> feedbackRowMapper = (rs, rowNum) -> {
        Feedback feedback = new Feedback();
        feedback.setId(rs.getLong("id"));
        feedback.setSessionId(rs.getLong("session_id"));
        feedback.setUserId(rs.getLong("user_id"));
        feedback.setTargetUserId(rs.getLong("target_user_id"));
        feedback.setRating(rs.getInt("rating"));
        feedback.setComment(rs.getString("comment"));
        feedback.setCreatedAt(rs.getTimestamp("created_at").toLocalDateTime());
        return feedback;
    };
    
    public Feedback save(Feedback feedback) {
        String sql = "INSERT INTO feedback (session_id, user_id, target_user_id, rating, comment, created_at) " +
                     "VALUES (?, ?, ?, ?, ?, NOW())";
        
        KeyHolder keyHolder = new GeneratedKeyHolder();
        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setLong(1, feedback.getSessionId());
            ps.setLong(2, feedback.getUserId());
            ps.setLong(3, feedback.getTargetUserId());
            ps.setInt(4, feedback.getRating());
            ps.setString(5, feedback.getComment());
            return ps;
        }, keyHolder);
        
        feedback.setId(keyHolder.getKey().longValue());
        return feedback;
    }
    
    public Optional<Feedback> findById(Long id) {
        String sql = "SELECT * FROM feedback WHERE id = ?";
        List<Feedback> feedbacks = jdbcTemplate.query(sql, feedbackRowMapper, id);
        return feedbacks.isEmpty() ? Optional.empty() : Optional.of(feedbacks.get(0));
    }
    
    public List<Feedback> findByTargetUserId(Long targetUserId) {
        String sql = "SELECT * FROM feedback WHERE target_user_id = ? ORDER BY created_at DESC";
        return jdbcTemplate.query(sql, feedbackRowMapper, targetUserId);
    }
    
    public List<Feedback> findBySessionId(Long sessionId) {
        String sql = "SELECT * FROM feedback WHERE session_id = ?";
        return jdbcTemplate.query(sql, feedbackRowMapper, sessionId);
    }
    
    public Double getAverageRating(Long targetUserId) {
        String sql = "SELECT AVG(rating) FROM feedback WHERE target_user_id = ?";
        Double avg = jdbcTemplate.queryForObject(sql, Double.class, targetUserId);
        return avg != null ? avg : 0.0;
    }
    
    public boolean existsBySessionIdAndUserId(Long sessionId, Long userId) {
        String sql = "SELECT COUNT(*) FROM feedback WHERE session_id = ? AND user_id = ?";
        Integer count = jdbcTemplate.queryForObject(sql, Integer.class, sessionId, userId);
        return count != null && count > 0;
    }
}
