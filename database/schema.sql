CREATE DATABASE IF NOT EXISTS job_portal;

USE job_portal;

DROP TABLE IF EXISTS applications;
DROP TABLE IF EXISTS jobs;
DROP TABLE IF EXISTS companies;
DROP TABLE IF EXISTS users;


-- users

CREATE TABLE users (
    id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    password_hash varchar(255) NOT NULL,
    role ENUM("JOB_SEEKER", "RECRUITER", "ADMIN") NOT NULL DEFAULT 'JOB_SEEKER',
    phone VARCHAR(20),
    headline VARCHAR(150),
    experience_years INT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY(id),
    UNIQUE KEY uq_user_email (email)
) ENGINE=InnoDB;


-- companies
-- (users) 1 - 1 (companies) 
CREATE TABLE companies (
    id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    website VARCHAR(255),
    recuriter_id INT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY(id),
    UNIQUE KEY uq_companies_recruiter (recuriter_id),
    UNIQUE KEY uq_company_name (name),
    FOREIGN KEY(recuriter_id) REFERENCES users(id)
) ENGINE=InnoDB;

-- jobs
CREATE TABLE jobs (
    id INT NOT NULL AUTO_INCREMENT,
    company_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    employment_type ENUM('FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERNSHIP') NOT NULL,
    location VARCHAR(100) NOT NULL,
    salary_min INT,
    salary_max INT,
    experience_min INT,
    experience_max INT,
    status ENUM('OPEN', 'CLOSED') NOT NULL DEFAULT 'OPEN',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,


    PRIMARY KEY (id),
    FOREIGN KEY(company_id) REFERENCES companies (id),
    CONSTRAINT chk_job_experience CHECK(experience_min <= experience_max),
    CONSTRAINT chk_salary CHECK(salary_min IS NULL OR salary_max IS NULL OR salary_min <= salary_max)
) ENGINE=InnoDB;


-- application
-- jobs (1) - applications (many)
-- users (1) - applications (many)

CREATE TABLE applications (
    id INT NOT NULL AUTO_INCREMENT,
    applicant_id INT NOT NULL,
    job_id INT NOT NULL,
    cover_letter TEXT,
    status enum('APPLIED', 'SHORTLISTED', 'REJECTED') NOT NULL DEFAULT 'APPLIED',
    applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_applications_job_applicant (job_id, applicant_id),
    FOREIGN KEY (applicant_id) REFERENCES users (id),
    FOREIGN KEY (job_id) REFERENCES jobs (id)
) ENGINE=InnoDB;