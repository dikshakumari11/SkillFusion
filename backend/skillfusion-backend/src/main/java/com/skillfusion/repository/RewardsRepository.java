package com.skillfusion.repository;

import com.skillfusion.model.Rewards;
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
public class RewardsRepository {
    
    @Autowired
    private JdbcTemplate jdbcTemplate;
    
    private RowMapper<Rewards> rewardsRowMapper = (rs, rowNum) -> {
        Rewards rewards = new Rewards();
        rewards.setId(rs.getLong("id"));
        rewards.setUserId(rs.getLong("user_id"));
        rewards.setPoints(rs.getInt("points"));
        rewards.setBadgeName(rs.getString("badge_name"));
        rewards.setLevel(rs.getInt("level"));
        rewards.setAchievement(rs.getString("achievement"));
        rewards.setEarnedAt(rs.getTimestamp("earned_at").toLocalDateTime());
        return rewards;
    };
    
    public Rewards save(Rewards rewards) {
        String sql = "INSERT INTO rewards (user_id, points, badge_name, level, achievement, earned_at) " +
                     "VALUES (?, ?, ?, ?, ?, NOW())";
        
        KeyHolder keyHolder = new GeneratedKeyHolder();
        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setLong(1, rewards.getUserId());
            ps.setInt(2, rewards.getPoints());
            ps.setString(3, rewards.getBadgeName());
            ps.setInt(4, rewards.getLevel());
            ps.setString(5, rewards.getAchievement());
            return ps;
        }, keyHolder);
        
        rewards.setId(keyHolder.getKey().longValue());
        return rewards;
    }
    
    public List<Rewards> findByUserId(Long userId) {
        String sql = "SELECT * FROM rewards WHERE user_id = ? ORDER BY earned_at DESC";
        return jdbcTemplate.query(sql, rewardsRowMapper, userId);
    }
    
    public Integer getTotalPoints(Long userId) {
        String sql = "SELECT COALESCE(SUM(points), 0) FROM rewards WHERE user_id = ?";
        return jdbcTemplate.queryForObject(sql, Integer.class, userId);
    }
    
    public Optional<Rewards> findLatestBadge(Long userId) {
        String sql = "SELECT * FROM rewards WHERE user_id = ? AND badge_name IS NOT NULL " +
                     "ORDER BY earned_at DESC LIMIT 1";
        List<Rewards> rewards = jdbcTemplate.query(sql, rewardsRowMapper, userId);
        return rewards.isEmpty() ? Optional.empty() : Optional.of(rewards.get(0));
    }
    
    public Integer getUserLevel(Long userId) {
        String sql = "SELECT COALESCE(MAX(level), 1) FROM rewards WHERE user_id = ?";
        Integer level = jdbcTemplate.queryForObject(sql, Integer.class, userId);
        return level != null ? level : 1;
    }
}
