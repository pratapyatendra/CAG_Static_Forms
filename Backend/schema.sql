-- ============================================================
--  CAG DATABASE SCHEMA
--  Run once: mysql -u root -p < schema.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS cag_db;
USE cag_db;

-- Table 1: Nomination of DA Cadre Official (Form 1)
CREATE TABLE IF NOT EXISTS nominations (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  state         VARCHAR(100)             NOT NULL,
  employee_name VARCHAR(150)             NOT NULL,
  designation   ENUM('DA', 'DAO', 'SDA') NOT NULL,
  email         VARCHAR(200)             NOT NULL,
  mobile        VARCHAR(20)              NOT NULL,
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table 2: MKI (Form 2)
CREATE TABLE IF NOT EXISTS mki (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  due_date    DATE     NOT NULL,
  alloc_date  DATE     NOT NULL,
  comment     TEXT,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table 3: MCA (Form 3)
CREATE TABLE IF NOT EXISTS mca (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  due_date    DATE     NOT NULL,
  alloc_date  DATE     NOT NULL,
  comment     TEXT,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
