package com.skillfusion.repository;

import com.skillfusion.model.User;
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
public class UserRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    private RowMapper<User> userRowMapper = (rs, rowNum) -> {
        User user = new User();
        user.setId(rs.getLong("id"));
        user.setName(rs.getString("name"));
        user.setEmail(rs.getString("email"));
        user.setPassword(rs.getString("password"));
        user.setRole(rs.getString("role"));
        user.setSkillsOffered(rs.getString("skills_offered"));
        user.setSkillsWanted(rs.getString("skills_wanted"));
        user.setRating(rs.getDouble("rating"));
        user.setBio(rs.getString("bio"));
        user.setAvailability(rs.getString("availability"));
        user.setTotalSessions(rs.getInt("total_sessions"));
        user.setCreatedAt(rs.getTimestamp("created_at").toLocalDateTime());
        user.setUpdatedAt(rs.getTimestamp("updated_at").toLocalDateTime());
        return user;
    };

    public User save(User user) {
        String sql = "INSERT INTO users (name, email, password, role, skills_offered, skills_wanted, " +
                "bio, availability, rating, total_sessions, created_at, updated_at) " +
                "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())";

        KeyHolder keyHolder = new GeneratedKeyHolder();
        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setString(1, user.getName());
            ps.setString(2, user.getEmail());
            ps.setString(3, user.getPassword());
            ps.setString(4, user.getRole());
            ps.setString(5, user.getSkillsOffered());
            ps.setString(6, user.getSkillsWanted());
            ps.setString(7, user.getBio());
            ps.setString(8, user.getAvailability());
            ps.setDouble(9, user.getRating() != null ? user.getRating() : 0.0);
            ps.setInt(10, user.getTotalSessions() != null ? user.getTotalSessions() : 0);
            return ps;
        }, keyHolder);

        user.setId(keyHolder.getKey().longValue());
        return user;
    }

    public Optional<User> findByEmail(String email) {
        String sql = "SELECT * FROM users WHERE email = ?";
        List<User> users = jdbcTemplate.query(sql, userRowMapper, email);
        return users.isEmpty() ? Optional.empty() : Optional.of(users.get(0));
    }

    public Optional<User> findById(Long id) {
        String sql = "SELECT * FROM users WHERE id = ?";
        List<User> users = jdbcTemplate.query(sql, userRowMapper, id);
        return users.isEmpty() ? Optional.empty() : Optional.of(users.get(0));
    }

    public List<User> findAll() {
        String sql = "SELECT * FROM users";
        return jdbcTemplate.query(sql, userRowMapper);
    }

    public User update(User user) {
        String sql = "UPDATE users SET name = ?, skills_offered = ?, skills_wanted = ?, " +
                "bio = ?, availability = ?, rating = ?, total_sessions = ?, updated_at = NOW() " +
                "WHERE id = ?";
        jdbcTemplate.update(sql, user.getName(), user.getSkillsOffered(), user.getSkillsWanted(),
                user.getBio(), user.getAvailability(), user.getRating(), user.getTotalSessions(), user.getId());
        return user;
    }

    public void updateRating(Long userId, Double newRating) {
        String sql = "UPDATE users SET rating = ?, updated_at = NOW() WHERE id = ?";
        jdbcTemplate.update(sql, newRating, userId);
    }

    public void incrementSessionCount(Long userId) {
        String sql = "UPDATE users SET total_sessions = total_sessions + 1, updated_at = NOW() WHERE id = ?";
        jdbcTemplate.update(sql, userId);
    }

    public List<User> findByRole(String role) {
        String sql = "SELECT * FROM users WHERE role = ? OR role = 'BOTH'";
        return jdbcTemplate.query(sql, userRowMapper, role);
    }

    public boolean existsByEmail(String email) {
        String sql = "SELECT COUNT(*) FROM users WHERE email = ?";
        Integer count = jdbcTemplate.queryForObject(sql, Integer.class, email);
        return count != null && count > 0;
    }

    public void updatePassword(Long userId, String encodedPassword) {
        String sql = "UPDATE users SET password = ?, updated_at = NOW() WHERE id = ?";
        jdbcTemplate.update(sql, encodedPassword, userId);
    }
}
