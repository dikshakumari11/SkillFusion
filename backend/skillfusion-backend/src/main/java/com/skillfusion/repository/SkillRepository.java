package com.skillfusion.repository;

import com.skillfusion.model.Skill;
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
public class SkillRepository {
    
    @Autowired
    private JdbcTemplate jdbcTemplate;
    
    private RowMapper<Skill> skillRowMapper = (rs, rowNum) -> {
        Skill skill = new Skill();
        skill.setId(rs.getLong("id"));
        skill.setName(rs.getString("name"));
        skill.setCategory(rs.getString("category"));
        skill.setDifficulty(rs.getString("difficulty"));
        skill.setDescription(rs.getString("description"));
        return skill;
    };
    
    public Skill save(Skill skill) {
        String sql = "INSERT INTO skills (name, category, difficulty, description) VALUES (?, ?, ?, ?)";
        
        KeyHolder keyHolder = new GeneratedKeyHolder();
        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setString(1, skill.getName());
            ps.setString(2, skill.getCategory());
            ps.setString(3, skill.getDifficulty());
            ps.setString(4, skill.getDescription());
            return ps;
        }, keyHolder);
        
        skill.setId(keyHolder.getKey().longValue());
        return skill;
    }
    
    public Optional<Skill> findById(Long id) {
        String sql = "SELECT * FROM skills WHERE id = ?";
        List<Skill> skills = jdbcTemplate.query(sql, skillRowMapper, id);
        return skills.isEmpty() ? Optional.empty() : Optional.of(skills.get(0));
    }
    
    public Optional<Skill> findByName(String name) {
        String sql = "SELECT * FROM skills WHERE name = ?";
        List<Skill> skills = jdbcTemplate.query(sql, skillRowMapper, name);
        return skills.isEmpty() ? Optional.empty() : Optional.of(skills.get(0));
    }
    
    public List<Skill> findAll() {
        String sql = "SELECT * FROM skills ORDER BY name";
        return jdbcTemplate.query(sql, skillRowMapper);
    }
    
    public List<Skill> findByCategory(String category) {
        String sql = "SELECT * FROM skills WHERE category = ? ORDER BY name";
        return jdbcTemplate.query(sql, skillRowMapper, category);
    }
    
    public List<Skill> searchByName(String namePattern) {
        String sql = "SELECT * FROM skills WHERE name LIKE ? ORDER BY name";
        return jdbcTemplate.query(sql, skillRowMapper, "%" + namePattern + "%");
    }
}
