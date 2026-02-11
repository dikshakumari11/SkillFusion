-- SkillFusion Database Schema
-- H2 In-Memory Database

-- NOTE: Using CREATE TABLE IF NOT EXISTS to preserve existing data

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL,
    skills_offered TEXT,
    skills_wanted TEXT,
    rating DOUBLE DEFAULT 0.0,
    bio TEXT,
    availability TEXT,
    total_sessions INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

-- Skills Table
CREATE TABLE IF NOT EXISTS skills (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL UNIQUE,
    category VARCHAR(50) NOT NULL,
    difficulty VARCHAR(20) NOT NULL,
    description TEXT
);

CREATE INDEX IF NOT EXISTS idx_skills_category ON skills(category);
CREATE INDEX IF NOT EXISTS idx_skills_name ON skills(name);

-- Sessions Table
CREATE TABLE IF NOT EXISTS sessions (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    teacher_id BIGINT NOT NULL,
    learner_id BIGINT NOT NULL,
    skill_id BIGINT NOT NULL,
    scheduled_time TIMESTAMP NOT NULL,
    time_slot VARCHAR(50),
    proposed_slots VARCHAR(1000),
    mode VARCHAR(20) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    decline_reason VARCHAR(255),
    duration INT NOT NULL,
    meeting_link VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (teacher_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (learner_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_sessions_teacher ON sessions(teacher_id);
CREATE INDEX IF NOT EXISTS idx_sessions_learner ON sessions(learner_id);
CREATE INDEX IF NOT EXISTS idx_sessions_scheduled ON sessions(scheduled_time);
CREATE INDEX IF NOT EXISTS idx_sessions_status ON sessions(status);

-- Feedback Table
CREATE TABLE IF NOT EXISTS feedback (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    session_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    target_user_id BIGINT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (session_id) REFERENCES sessions(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (target_user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_feedback_target ON feedback(target_user_id);
CREATE INDEX IF NOT EXISTS idx_feedback_session ON feedback(session_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_feedback_unique ON feedback(session_id, user_id);

-- Rewards Table (Gamification)
CREATE TABLE IF NOT EXISTS rewards (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    points INT DEFAULT 0,
    badge_name VARCHAR(100),
    level INT DEFAULT 1,
    achievement VARCHAR(255),
    earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_rewards_user ON rewards(user_id);

-- Password Reset Tokens Table
CREATE TABLE IF NOT EXISTS password_reset_tokens (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(100) NOT NULL,
    token VARCHAR(255) NOT NULL,
    expiry_date TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_reset_email ON password_reset_tokens(email);
CREATE INDEX IF NOT EXISTS idx_reset_token ON password_reset_tokens(token);

-- Insert Sample Skills
MERGE INTO skills (name, category, difficulty, description) KEY(name) VALUES
('Java', 'Programming', 'Intermediate', 'Object-oriented programming language'),
('Spring Boot', 'Programming', 'Advanced', 'Java framework for building web applications'),
('React', 'Programming', 'Intermediate', 'JavaScript library for building user interfaces'),
('Node.js', 'Programming', 'Intermediate', 'JavaScript runtime for server-side development'),
('Python', 'Programming', 'Beginner', 'High-level programming language'),
('Machine Learning', 'Programming', 'Advanced', 'AI and data science fundamentals'),
('UI Design', 'Design', 'Intermediate', 'User interface design principles'),
('UX Design', 'Design', 'Intermediate', 'User experience and usability design'),
('Figma', 'Design', 'Beginner', 'Design and prototyping tool'),
('SQL', 'Database', 'Intermediate', 'Database querying language'),
('MySQL', 'Database', 'Intermediate', 'Relational database management'),
('MongoDB', 'Database', 'Intermediate', 'NoSQL document database'),
('HTML', 'Web', 'Beginner', 'Markup language for web pages'),
('CSS', 'Web', 'Beginner', 'Styling language for web pages'),
('JavaScript', 'Web', 'Intermediate', 'Programming language for web development'),
('TypeScript', 'Programming', 'Intermediate', 'Typed superset of JavaScript'),
('GraphQL', 'API', 'Advanced', 'Query language for APIs'),
('REST API', 'API', 'Intermediate', 'RESTful web service design'),
('Docker', 'DevOps', 'Advanced', 'Containerization platform'),
('Kubernetes', 'DevOps', 'Advanced', 'Container orchestration');

-- Insert Sample Users (password is 'password123' hashed with BCrypt)
MERGE INTO users (name, email, password, role, skills_offered, skills_wanted, rating, bio, availability, total_sessions) KEY(email) VALUES
('Alice Johnson', 'alice@example.com', '$2a$10$xZyQDA.P1kLhKRAkPRJXaOvvwgNXvHPAkMD2b.8NmQZJqwZqQqKSu', 'TEACHER', '["Java","Spring Boot","SQL"]', '["React","UI Design"]', 4.5, 'Experienced Java developer with 5 years of teaching', '["Morning","Evening"]', 15),
('Bob Smith', 'bob@example.com', '$2a$10$xZyQDA.P1kLhKRAkPRJXaOvvwgNXvHPAkMD2b.8NmQZJqwZqQqKSu', 'BOTH', '["React","JavaScript","HTML","CSS"]', '["Node.js","MongoDB"]', 4.2, 'Frontend specialist, love teaching beginners', '["Afternoon","Evening"]', 22),
('Carol Davis', 'carol@example.com', '$2a$10$xZyQDA.P1kLhKRAkPRJXaOvvwgNXvHPAkMD2b.8NmQZJqwZqQqKSu', 'TEACHER', '["Python","Machine Learning","SQL"]', '["Docker","Kubernetes"]', 4.8, 'Data scientist passionate about AI education', '["Morning","Afternoon"]', 35),
('David Wilson', 'david@example.com', '$2a$10$xZyQDA.P1kLhKRAkPRJXaOvvwgNXvHPAkMD2b.8NmQZJqwZqQqKSu', 'LEARNER', '[]', '["Java","Spring Boot","MySQL"]', 0.0, 'Aspiring backend developer', '["Evening"]', 0),
('Emma Brown', 'emma@example.com', '$2a$10$xZyQDA.P1kLhKRAkPRJXaOvvwgNXvHPAkMD2b.8NmQZJqwZqQqKSu', 'BOTH', '["UI Design","UX Design","Figma"]', '["React","TypeScript"]', 4.6, 'Designer transitioning to frontend development', '["Flexible"]', 18),
('Frank Martinez', 'frank@example.com', '$2a$10$xZyQDA.P1kLhKRAkPRJXaOvvwgNXvHPAkMD2b.8NmQZJqwZqQqKSu', 'TEACHER', '["Node.js","MongoDB","REST API"]', '["GraphQL","Docker"]', 4.3, 'Backend engineer with focus on Node.js', '["Morning","Night"]', 28),
('Grace Lee', 'grace@example.com', '$2a$10$xZyQDA.P1kLhKRAkPRJXaOvvwgNXvHPAkMD2b.8NmQZJqwZqQqKSu', 'LEARNER', '[]', '["Python","Machine Learning"]', 0.0, 'Computer science student', '["Afternoon","Evening"]', 0);

-- Insert Sample Sessions (if no data exists)
MERGE INTO sessions (id, teacher_id, learner_id, skill_id, scheduled_time, mode, status, duration, meeting_link) KEY(id) VALUES
(1, 1, 4, 1, '2024-12-10 10:00:00', 'VIDEO', 'CONFIRMED', 60, 'https://meet.skillfusion.com/abc123'),
(2, 2, 7, 3, '2024-12-11 14:00:00', 'VIDEO', 'CONFIRMED', 90, 'https://meet.skillfusion.com/def456'),
(3, 3, 7, 5, '2024-12-12 09:00:00', 'VIDEO', 'PENDING', 60, 'https://meet.skillfusion.com/ghi789');

-- Insert Sample Feedback
MERGE INTO feedback (id, session_id, user_id, target_user_id, rating, comment) KEY(id) VALUES
(1, 1, 4, 1, 5, 'Excellent teacher! Very patient and knowledgeable'),
(2, 2, 7, 2, 4, 'Great session, learned a lot about React');

-- Insert Sample Rewards
MERGE INTO rewards (id, user_id, points, badge_name, level, achievement) KEY(id) VALUES
(1, 1, 150, 'Expert Teacher', 3, 'Completed 15 sessions'),
(2, 2, 200, 'Master Mentor', 4, 'Completed 22 sessions'),
(3, 3, 300, 'Legendary Educator', 5, 'Completed 35 sessions'),
(4, 4, 10, NULL, 1, 'First session booked'),
(5, 5, 180, 'Rising Star', 3, 'Completed 18 sessions');
