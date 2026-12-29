-- =====================================================
-- HACKATHON MANAGEMENT SYSTEM (MySQL 8.0.16+)
-- 9 tables, 4 services, one database per service.
-- Columns marked "ref" hold IDs owned by another service:
-- no foreign key, validate them through that service's API.
-- =====================================================


-- ============ AUTH & USER SERVICE ============
CREATE DATABASE auth_db;
USE auth_db;

CREATE TABLE users (
    user_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255),                 -- NULL for Google-only accounts
    auth_provider ENUM('LOCAL','GOOGLE') NOT NULL DEFAULT 'LOCAL',
    google_id VARCHAR(100) UNIQUE,
    reset_token_hash VARCHAR(255),
    reset_token_expires_at DATETIME,
    role ENUM('ORGANIZER','PARTICIPANT') NOT NULL,
    profile_image_url VARCHAR(500),
    college VARCHAR(150),
    skills TEXT,
    github_url VARCHAR(500),
    linkedin_url VARCHAR(500),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_user_credentials CHECK (
        (auth_provider = 'LOCAL' AND password_hash IS NOT NULL)
        OR (auth_provider = 'GOOGLE' AND google_id IS NOT NULL)
    )
);


-- ============ HACKATHON SERVICE ============
CREATE DATABASE hackathon_db;
USE hackathon_db;

CREATE TABLE hackathons (
    hackathon_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    organizer_id BIGINT NOT NULL,               -- ref: users
    title VARCHAR(200) NOT NULL,
    description TEXT,
    banner_url VARCHAR(500),
    logo_url VARCHAR(500),
    rules TEXT,
    eligibility TEXT,
    prizes TEXT,
    registration_fee DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    registration_start DATETIME NOT NULL,
    registration_end DATETIME NOT NULL,
    start_date DATETIME NOT NULL,
    end_date DATETIME NOT NULL,
    team_size_min INT NOT NULL,
    team_size_max INT NOT NULL,
    status ENUM('DRAFT','OPEN','ONGOING','COMPLETED','CANCELLED') NOT NULL DEFAULT 'DRAFT',
    results_published_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_hackathon_fee CHECK (registration_fee >= 0),
    CONSTRAINT chk_registration_dates CHECK (registration_end > registration_start),
    CONSTRAINT chk_event_dates CHECK (end_date > start_date),
    CONSTRAINT chk_team_size CHECK (team_size_min >= 1 AND team_size_max >= team_size_min),
    INDEX idx_hackathon_organizer (organizer_id)
);

CREATE TABLE problem_statements (
    problem_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    hackathon_id BIGINT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    requirements TEXT,
    CONSTRAINT fk_problem_hackathon FOREIGN KEY (hackathon_id)
        REFERENCES hackathons(hackathon_id) ON DELETE CASCADE,
    CONSTRAINT uq_problem_hackathon UNIQUE (problem_id, hackathon_id)
);

-- One submission per team, with its evaluation in the same row
CREATE TABLE submissions (
    submission_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    hackathon_id BIGINT NOT NULL,
    team_id BIGINT NOT NULL UNIQUE,             -- ref: teams
    problem_id BIGINT NOT NULL,
    project_title VARCHAR(200) NOT NULL,
    description TEXT,
    tech_stack TEXT,
    github_url VARCHAR(500),
    demo_url VARCHAR(500),
    documentation_url VARCHAR(500),
    screenshot_urls JSON,
    status ENUM('SUBMITTED','AI_REVIEWED','EVALUATED') NOT NULL DEFAULT 'SUBMITTED',
    submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    -- AI suggestion, never overwritten by the organizer
    ai_scores JSON,
    ai_feedback TEXT,

    -- Organizer's final scores, each 0 to 10
    innovation_score TINYINT,
    technical_score TINYINT,
    problem_solving_score TINYINT,
    uiux_score TINYINT,
    impact_score TINYINT,
    presentation_score TINYINT,
    total_score SMALLINT GENERATED ALWAYS AS
        (innovation_score + technical_score + problem_solving_score
         + uiux_score + impact_score + presentation_score) STORED,
    final_feedback TEXT,
    evaluated_at DATETIME,

    CONSTRAINT chk_scores CHECK (
        innovation_score BETWEEN 0 AND 10
        AND technical_score BETWEEN 0 AND 10
        AND problem_solving_score BETWEEN 0 AND 10
        AND uiux_score BETWEEN 0 AND 10
        AND impact_score BETWEEN 0 AND 10
        AND presentation_score BETWEEN 0 AND 10
    ),
    -- Problem statement must belong to the same hackathon
    CONSTRAINT fk_submission_problem FOREIGN KEY (problem_id, hackathon_id)
        REFERENCES problem_statements(problem_id, hackathon_id),
    INDEX idx_leaderboard (hackathon_id, total_score)
);


-- ============ PARTICIPATION SERVICE ============
CREATE DATABASE participation_db;
USE participation_db;

CREATE TABLE registrations (
    registration_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,                    -- ref: users
    hackathon_id BIGINT NOT NULL,               -- ref: hackathons
    status ENUM('PENDING_PAYMENT','ACTIVE','CANCELLED') NOT NULL DEFAULT 'PENDING_PAYMENT',
    registered_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_user_hackathon UNIQUE (user_id, hackathon_id)
);

-- One row per payment attempt
CREATE TABLE payments (
    payment_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    registration_id BIGINT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    gateway_order_id VARCHAR(200) NOT NULL UNIQUE,
    gateway_payment_id VARCHAR(200) UNIQUE,
    status ENUM('CREATED','SUCCESS','FAILED') NOT NULL DEFAULT 'CREATED',
    paid_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_payment_registration FOREIGN KEY (registration_id)
        REFERENCES registrations(registration_id)
);

CREATE TABLE teams (
    team_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    hackathon_id BIGINT NOT NULL,               -- ref: hackathons
    team_name VARCHAR(100) NOT NULL,
    team_logo_url VARCHAR(500),
    created_by BIGINT NOT NULL,                 -- ref: users
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_team_name UNIQUE (hackathon_id, team_name),
    CONSTRAINT uq_team_hackathon UNIQUE (team_id, hackathon_id)
);

-- Holds both invitations and members
CREATE TABLE team_members (
    team_member_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    team_id BIGINT NOT NULL,
    hackathon_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,                    -- ref: users
    status ENUM('INVITED','ACCEPTED','REJECTED') NOT NULL DEFAULT 'INVITED',
    is_captain BOOLEAN NOT NULL DEFAULT FALSE,
    invited_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    joined_at DATETIME,
    -- Non-NULL only once accepted: one team per user per hackathon
    accepted_user_id BIGINT GENERATED ALWAYS AS
        (IF(status = 'ACCEPTED', user_id, NULL)) VIRTUAL,
    CONSTRAINT fk_member_team FOREIGN KEY (team_id, hackathon_id)
        REFERENCES teams(team_id, hackathon_id) ON DELETE CASCADE,
    CONSTRAINT uq_team_user UNIQUE (team_id, user_id),
    CONSTRAINT uq_one_team_per_hackathon UNIQUE (hackathon_id, accepted_user_id)
);


-- ============ NOTIFICATION SERVICE ============
CREATE DATABASE notification_db;
USE notification_db;

CREATE TABLE notifications (
    notification_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,                    -- ref: users
    type VARCHAR(50) NOT NULL,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    email_sent_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_unread (user_id, is_read, created_at)
);
