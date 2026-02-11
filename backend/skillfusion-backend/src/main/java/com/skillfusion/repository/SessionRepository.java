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
        session.setTimeSlot(rs.getString("time_slot"));
        session.setProposedSlots(rs.getString("proposed_slots"));
        session.setMode(rs.getString("mode"));
        session.setStatus(rs.getString("status"));
        session.setDeclineReason(rs.getString("decline_reason"));
        session.setDuration(rs.getInt("duration"));
        session.setMeetingLink(rs.getString("meeting_link"));
        session.setCreatedAt(rs.getTimestamp("created_at").toLocalDateTime());
        session.setUpdatedAt(rs.getTimestamp("updated_at").toLocalDateTime());
        return session;
    };

    public Session save(Session session) {
        String sql = "INSERT INTO sessions (teacher_id, learner_id, skill_id, scheduled_time, time_slot, " +
                "proposed_slots, mode, status, decline_reason, duration, meeting_link, created_at, updated_at) " +
                "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())";

        KeyHolder keyHolder = new GeneratedKeyHolder();
        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setLong(1, session.getTeacherId());
            ps.setLong(2, session.getLearnerId());
            ps.setLong(3, session.getSkillId());
            ps.setObject(4, session.getScheduledTime());
            ps.setString(5, session.getTimeSlot());
            ps.setString(6, session.getProposedSlots());
            ps.setString(7, session.getMode());
            ps.setString(8, session.getStatus());
            ps.setString(9, session.getDeclineReason());
            ps.setInt(10, session.getDuration());
            ps.setString(11, session.getMeetingLink());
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

    public List<Session> findPendingByMentorId(Long mentorId) {
        String sql = "SELECT * FROM sessions WHERE teacher_id = ? AND status = 'PENDING' ORDER BY created_at DESC";
        return jdbcTemplate.query(sql, sessionRowMapper, mentorId);
    }

    public List<Session> findAcceptedByLearnerId(Long learnerId) {
        String sql = "SELECT * FROM sessions WHERE learner_id = ? AND status = 'ACCEPTED' ORDER BY created_at DESC";
        return jdbcTemplate.query(sql, sessionRowMapper, learnerId);
    }

    public Session updateStatus(Long sessionId, String status) {
        String sql = "UPDATE sessions SET status = ?, updated_at = NOW() WHERE id = ?";
        jdbcTemplate.update(sql, status, sessionId);
        return findById(sessionId).orElse(null);
    }

    public Session acceptSession(Long sessionId, String proposedSlots) {
        String sql = "UPDATE sessions SET status = 'ACCEPTED', proposed_slots = ?, updated_at = NOW() WHERE id = ?";
        jdbcTemplate.update(sql, proposedSlots, sessionId);
        return findById(sessionId).orElse(null);
    }

    public Session declineSession(Long sessionId, String reason) {
        String sql = "UPDATE sessions SET status = 'DECLINED', decline_reason = ?, updated_at = NOW() WHERE id = ?";
        jdbcTemplate.update(sql, reason, sessionId);
        return findById(sessionId).orElse(null);
    }

    public Session confirmTimeSlot(Long sessionId, String timeSlot, LocalDateTime scheduledTime) {
        String sql = "UPDATE sessions SET status = 'CONFIRMED', time_slot = ?, scheduled_time = ?, updated_at = NOW() WHERE id = ?";
        jdbcTemplate.update(sql, timeSlot, scheduledTime, sessionId);
        return findById(sessionId).orElse(null);
    }

    public Session update(Session session) {
        String sql = "UPDATE sessions SET scheduled_time = ?, time_slot = ?, proposed_slots = ?, mode = ?, status = ?, "
                +
                "decline_reason = ?, duration = ?, meeting_link = ?, updated_at = NOW() WHERE id = ?";
        jdbcTemplate.update(sql, session.getScheduledTime(), session.getTimeSlot(), session.getProposedSlots(),
                session.getMode(), session.getStatus(), session.getDeclineReason(),
                session.getDuration(), session.getMeetingLink(), session.getId());
        return session;
    }

    public List<Session> findUpcomingSessions(Long userId) {
        String sql = "SELECT * FROM sessions WHERE (teacher_id = ? OR learner_id = ?) " +
                "AND scheduled_time > NOW() AND status NOT IN ('CANCELLED', 'DECLINED') ORDER BY scheduled_time";
        return jdbcTemplate.query(sql, sessionRowMapper, userId, userId);
    }
}
