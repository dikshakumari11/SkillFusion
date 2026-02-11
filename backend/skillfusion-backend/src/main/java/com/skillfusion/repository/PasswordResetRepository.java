package com.skillfusion.repository;

import com.skillfusion.model.PasswordResetToken;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

import java.sql.PreparedStatement;
import java.sql.Statement;
import java.sql.Timestamp;
import java.util.List;
import java.util.Optional;

@Repository
public class PasswordResetRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    private RowMapper<PasswordResetToken> tokenRowMapper = (rs, rowNum) -> {
        PasswordResetToken token = new PasswordResetToken();
        token.setId(rs.getLong("id"));
        token.setEmail(rs.getString("email"));
        token.setToken(rs.getString("token"));
        token.setExpiryTime(rs.getTimestamp("expiry_time").toLocalDateTime());
        token.setUsed(rs.getBoolean("used"));
        token.setCreatedAt(rs.getTimestamp("created_at").toLocalDateTime());
        return token;
    };

    public PasswordResetToken save(PasswordResetToken token) {
        String sql = "INSERT INTO password_reset_tokens (email, token, expiry_time, used, created_at) " +
                "VALUES (?, ?, ?, ?, NOW())";

        KeyHolder keyHolder = new GeneratedKeyHolder();
        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setString(1, token.getEmail());
            ps.setString(2, token.getToken());
            ps.setTimestamp(3, Timestamp.valueOf(token.getExpiryTime()));
            ps.setBoolean(4, token.getUsed() != null ? token.getUsed() : false);
            return ps;
        }, keyHolder);

        token.setId(keyHolder.getKey().longValue());
        return token;
    }

    public Optional<PasswordResetToken> findByToken(String token) {
        String sql = "SELECT * FROM password_reset_tokens WHERE token = ?";
        List<PasswordResetToken> tokens = jdbcTemplate.query(sql, tokenRowMapper, token);
        return tokens.isEmpty() ? Optional.empty() : Optional.of(tokens.get(0));
    }

    public Optional<PasswordResetToken> findValidTokenByEmail(String email) {
        String sql = "SELECT * FROM password_reset_tokens WHERE email = ? AND used = FALSE " +
                "AND expiry_time > NOW() ORDER BY created_at DESC LIMIT 1";
        List<PasswordResetToken> tokens = jdbcTemplate.query(sql, tokenRowMapper, email);
        return tokens.isEmpty() ? Optional.empty() : Optional.of(tokens.get(0));
    }

    public void markAsUsed(Long id) {
        String sql = "UPDATE password_reset_tokens SET used = TRUE WHERE id = ?";
        jdbcTemplate.update(sql, id);
    }

    public void deleteExpiredTokens() {
        String sql = "DELETE FROM password_reset_tokens WHERE expiry_time < NOW() OR used = TRUE";
        jdbcTemplate.update(sql);
    }

    public void deleteByEmail(String email) {
        String sql = "DELETE FROM password_reset_tokens WHERE email = ?";
        jdbcTemplate.update(sql, email);
    }
}
