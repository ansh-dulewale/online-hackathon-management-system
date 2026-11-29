-- =========================================
-- HACKATHON MANAGEMENT SYSTEM
-- Database Creation Script
-- =========================================

CREATE DATABASE hackathon_management;

USE hackathon_management;


-- =========================================
-- 1. USERS TABLE
-- =========================================

CREATE TABLE users (
    user_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('ORGANIZER', 'PARTICIPANT') NOT NULL,
    profile_image_url VARCHAR(500),
    college VARCHAR(150),
    skills TEXT,
    github_url VARCHAR(500),
    linkedin_url VARCHAR(500),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);


-- =========================================
-- 2. HACKATHONS TABLE
-- =========================================

CREATE TABLE hackathons (
    hackathon_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    organizer_id BIGINT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    banner_url VARCHAR(500),
    rules TEXT,
    eligibility TEXT,
    registration_fee DECIMAL(10,2) DEFAULT 0.00,
    registration_start DATETIME NOT NULL,
    registration_end DATETIME NOT NULL,
    start_date DATETIME NOT NULL,
    end_date DATETIME NOT NULL,
    team_size_min INT NOT NULL,
    team_size_max INT NOT NULL,
    status ENUM(
        'DRAFT',
        'OPEN',
        'ONGOING',
        'COMPLETED',
        'CANCELLED'
    ) DEFAULT 'DRAFT',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_hackathon_organizer
        FOREIGN KEY (organizer_id)
        REFERENCES users(user_id)
);


-- =========================================
-- 3. PROBLEM STATEMENTS TABLE
-- =========================================

CREATE TABLE problem_statements (
    problem_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    hackathon_id BIGINT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    requirements TEXT,

    CONSTRAINT fk_problem_hackathon
        FOREIGN KEY (hackathon_id)
        REFERENCES hackathons(hackathon_id)
        ON DELETE CASCADE
);


-- =========================================
-- 4. REGISTRATIONS TABLE
-- =========================================

CREATE TABLE registrations (
    registration_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    hackathon_id BIGINT NOT NULL,
    registered_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    status ENUM('ACTIVE', 'CANCELLED') DEFAULT 'ACTIVE',

    CONSTRAINT fk_registration_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id),

    CONSTRAINT fk_registration_hackathon
        FOREIGN KEY (hackathon_id)
        REFERENCES hackathons(hackathon_id)
        ON DELETE CASCADE,

    -- One user can register only once for a hackathon
    CONSTRAINT uq_user_hackathon
        UNIQUE (user_id, hackathon_id)
);


-- =========================================
-- 5. PAYMENTS TABLE
-- =========================================

CREATE TABLE payments (
    payment_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    registration_id BIGINT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    gateway_order_id VARCHAR(200),
    gateway_payment_id VARCHAR(200),
    status ENUM('CREATED', 'SUCCESS', 'FAILED') DEFAULT 'CREATED',
    paid_at DATETIME,

    CONSTRAINT fk_payment_registration
        FOREIGN KEY (registration_id)
        REFERENCES registrations(registration_id)
        ON DELETE CASCADE,

    -- One registration can have at most one payment
    CONSTRAINT uq_payment_registration
        UNIQUE (registration_id)
);


-- =========================================
-- 6. TEAMS TABLE
-- =========================================

CREATE TABLE teams (
    team_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    hackathon_id BIGINT NOT NULL,
    team_name VARCHAR(100) NOT NULL,
    team_logo_url VARCHAR(500),
    created_by BIGINT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_team_hackathon
        FOREIGN KEY (hackathon_id)
        REFERENCES hackathons(hackathon_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_team_creator
        FOREIGN KEY (created_by)
        REFERENCES users(user_id)
);


-- =========================================
-- 7. TEAM MEMBERS TABLE
-- =========================================

CREATE TABLE team_members (
    team_member_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    team_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    is_captain BOOLEAN DEFAULT FALSE,

    CONSTRAINT fk_team_member_team
        FOREIGN KEY (team_id)
        REFERENCES teams(team_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_team_member_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id),

    -- Same user cannot join the same team twice
    CONSTRAINT uq_team_user
        UNIQUE (team_id, user_id)
);


-- =========================================
-- 8. SUBMISSIONS TABLE
-- =========================================

CREATE TABLE submissions (
    submission_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    team_id BIGINT NOT NULL,
    problem_id BIGINT NOT NULL,
    project_title VARCHAR(200) NOT NULL,
    description TEXT,
    tech_stack TEXT,
    github_url VARCHAR(500),
    demo_url VARCHAR(500),
    submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    status ENUM('SUBMITTED', 'EVALUATED') DEFAULT 'SUBMITTED',

    CONSTRAINT fk_submission_team
        FOREIGN KEY (team_id)
        REFERENCES teams(team_id)
        ON DELETE CASCADE,

    CONSTRAINT fk_submission_problem
        FOREIGN KEY (problem_id)
        REFERENCES problem_statements(problem_id),

    -- One team can submit only once
    CONSTRAINT uq_submission_team
        UNIQUE (team_id)
);


-- =========================================
-- 9. EVALUATIONS TABLE
-- =========================================

CREATE TABLE evaluations (
    evaluation_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    submission_id BIGINT NOT NULL,
    innovation_score INT NOT NULL,
    technical_score INT NOT NULL,
    uiux_score INT NOT NULL,
    impact_score INT NOT NULL,
    presentation_score INT NOT NULL,
    total_score INT NOT NULL,
    feedback TEXT,
    evaluated_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_evaluation_submission
        FOREIGN KEY (submission_id)
        REFERENCES submissions(submission_id)
        ON DELETE CASCADE,

    -- One submission can have only one final evaluation
    CONSTRAINT uq_evaluation_submission
        UNIQUE (submission_id)
);