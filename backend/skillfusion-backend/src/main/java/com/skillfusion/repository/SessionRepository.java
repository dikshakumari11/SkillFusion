package com.skillfusion.repository;

import com.skillfusion.model.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

import java.sql.PreparedStatement;
import java.sql.Statement;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public class SessionRepository {
    
    @Autowired
    private JdbcTemplate jdbcTemplate;
    
    private RowMapper<Session> sessionRowMapper = (rs, rowNum) -> {
        Session session = new Session();
        session.setId(rs.getLong("id"));
        session.setTeacherId(rs.getLong("teacher_id"));
        session.setLearnerId(rs.getLong("learner_id"));
        session.setSkillId(rs.getLong("skill_id"));
        session.setScheduledTime(rs.getTimestamp("scheduled_time").toLocalDateTime());
        session.setMode(rs.getString("mode"));
        session.setStatus(rs.getString("status"));
        session.setDuration(rs.getInt("duration"));
        session.setMeetingLink(rs.getString("meeting_link"));
        session.setCreatedAt(rs.getTimestamp("created_at").toLocalDateTime());
        session.setUpdatedAt(rs.getTimestamp("updated_at").toLocalDateTime());
        return session;
    };
    
    public Session save(Session session) {
        String sql = "INSERT INTO sessions (teacher_id, learner_id, skill_id, scheduled_time, mode, " +
                     "status, duration, meeting_link, created_at, updated_at) " +
                     "VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())";
        
        KeyHolder keyHolder = new GeneratedKeyHolder();
        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setLong(1, session.getTeacherId());
            ps.setLong(2, session.getLearnerId());
            ps.setLong(3, session.getSkillId());
            ps.setObject(4, session.getScheduledTime());
            ps.setString(5, session.getMode());
            ps.setString(6, session.getStatus());
            ps.setInt(7, session.getDuration());
            ps.setString(8, session.getMeetingLink());
            return ps;
        }, keyHolder);
        
        session.setId(keyHolder.getKey().longValue());
        return session;
    }
    
    public Optional<Session> findById(Long id) {
        String sql = "SELECT * FROM sessions WHERE id = ?";
        List<Session> sessions = jdbcTemplate.query(sql, sessionRowMapper, id);
        return sessions.isEmpty() ? Optional.empty() : Optional.of(sessions.get(0));
    }
    
    public List<Session> findByUserId(Long userId) {
        String sql = "SELECT * FROM sessions WHERE teacher_id = ? OR learner_id = ? ORDER BY scheduled_time DESC";
        return jdbcTemplate.query(sql, sessionRowMapper, userId, userId);
    }
    
    public List<Session> findByTeacherId(Long teacherId) {
        String sql = "SELECT * FROM sessions WHERE teacher_id = ? ORDER BY scheduled_time DESC";
        return jdbcTemplate.query(sql, sessionRowMapper, teacherId);
    }
    
    public List<Session> findByLearnerId(Long learnerId) {
        String sql = "SELECT * FROM sessions WHERE learner_id = ? ORDER BY scheduled_time DESC";
        return jdbcTemplate.query(sql, sessionRowMapper, learnerId);
    }
    
    public List<Session> findByStatus(String status) {
        String sql = "SELECT * FROM sessions WHERE status = ? ORDER BY scheduled_time";
        return jdbcTemplate.query(sql, sessionRowMapper, status);
    }
    
    public Session updateStatus(Long sessionId, String status) {
        String sql = "UPDATE sessions SET status = ?, updated_at = NOW() WHERE id = ?";
        jdbcTemplate.update(sql, status, sessionId);
        return findById(sessionId).orElse(null);
    }
    
    public Session update(Session session) {
        String sql = "UPDATE sessions SET scheduled_time = ?, mode = ?, status = ?, " +
                     "duration = ?, meeting_link = ?, updated_at = NOW() WHERE id = ?";
        jdbcTemplate.update(sql, session.getScheduledTime(), session.getMode(), session.getStatus(),
                session.getDuration(), session.getMeetingLink(), session.getId());
        return session;
    }
    
    public List<Session> findUpcomingSessions(Long userId) {
        String sql = "SELECT * FROM sessions WHERE (teacher_id = ? OR learner_id = ?) " +
                     "AND scheduled_time > NOW() AND status != 'CANCELLED' ORDER BY scheduled_time";
        return jdbcTemplate.query(sql, sessionRowMapper, userId, userId);
    }
}
