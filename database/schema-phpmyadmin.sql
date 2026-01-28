-- ============================================
-- PORTAL NUMERIQUE UNIVERSITAIRE - MySQL
-- Copier-coller tout ce script dans phpMyAdmin (onglet SQL), puis Exécuter.
-- ============================================

CREATE DATABASE IF NOT EXISTS portail_universitaire;
USE portail_universitaire;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- --------------------------------------------
-- Départements
-- --------------------------------------------
CREATE TABLE IF NOT EXISTS departments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  external_id VARCHAR(20) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(200) NOT NULL,
  role ENUM('student','teacher','admin') NOT NULL,
  department_id INT NULL,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (department_id) REFERENCES departments(id)
);

CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(200) NOT NULL,
  coefficient INT DEFAULT 1,
  semester ENUM('S1','S2') NOT NULL,
  class_name VARCHAR(50) NULL,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS course_teachers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  teacher_id INT NOT NULL,
  UNIQUE KEY uk_course_teacher (course_id, teacher_id),
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  FOREIGN KEY (teacher_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS course_enrollments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  student_id INT NOT NULL,
  enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uk_course_student (course_id, student_id),
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS assignments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NULL,
  assignment_type ENUM('tp','td','project','exercise') DEFAULT 'tp',
  due_date DATE NOT NULL,
  points INT DEFAULT 20,
  attachment_path VARCHAR(500) NULL,
  created_by INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS assignment_submissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  assignment_id INT NOT NULL,
  student_id INT NOT NULL,
  status ENUM('pending','in_progress','submitted') DEFAULT 'pending',
  submitted_at TIMESTAMP NULL,
  file_path VARCHAR(500) NULL,
  grade DECIMAL(5,2) NULL,
  feedback TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_assignment_student (assignment_id, student_id),
  FOREIGN KEY (assignment_id) REFERENCES assignments(id) ON DELETE CASCADE,
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS grades (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  course_id INT NOT NULL,
  assignment_id INT NULL,
  evaluation_type ENUM('exam','td','tp','project','other') DEFAULT 'other',
  grade DECIMAL(5,2) NOT NULL,
  coefficient INT DEFAULT 1,
  status ENUM('draft','validated') DEFAULT 'validated',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  FOREIGN KEY (assignment_id) REFERENCES assignments(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS schedules (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  day_of_week ENUM('Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi') NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  room VARCHAR(50) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS materials (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NULL,
  file_type VARCHAR(20) NULL,
  file_path VARCHAR(500) NOT NULL,
  file_size_mb DECIMAL(10,2) NULL,
  created_by INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sender_id INT NOT NULL,
  recipient_id INT NULL,
  course_id INT NULL,
  subject VARCHAR(255) NOT NULL,
  body TEXT NOT NULL,
  is_read TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (recipient_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS administrative_requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  request_type ENUM('attestation','releve','stage','justificatif','other') NOT NULL,
  message TEXT NULL,
  attachment_path VARCHAR(500) NULL,
  status ENUM('pending','in_progress','approved','rejected') DEFAULT 'pending',
  priority ENUM('normal','urgent') DEFAULT 'normal',
  processed_by INT NULL,
  processed_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (processed_by) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS attendances (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  course_id INT NOT NULL,
  session_date DATE NOT NULL,
  is_present TINYINT(1) DEFAULT 1,
  is_justified TINYINT(1) DEFAULT 0,
  notes TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_attendance (student_id, course_id, session_date),
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS announcements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  priority ENUM('low','medium','high') DEFAULT 'medium',
  target ENUM('all','students','teachers','department') DEFAULT 'all',
  department_id INT NULL,
  created_by INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS journal_entries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  session_date DATE NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT NULL,
  work_to_do TEXT NULL,
  created_by INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
);

SET FOREIGN_KEY_CHECKS = 1;

-- --------------------------------------------
-- Seed: départements
-- --------------------------------------------
INSERT IGNORE INTO departments (id, name) VALUES (1, 'Informatique'), (2, 'Gestion'), (3, 'Droit'), (4, 'Langues');

-- --------------------------------------------
-- Seed: utilisateurs (mot de passe = "password")
-- Hash bcrypt pour "password"
-- --------------------------------------------
INSERT IGNORE INTO users (id, external_id, email, password_hash, full_name, role, department_id) VALUES
(1, 'STU001', 'marie.dupont@univ.fr', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Marie Dupont', 'student', 1),
(2, 'TCH001', 'j.martin@univ.fr', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Prof. Jean Martin', 'teacher', 1),
(3, 'ADM001', 'sophie.laurent@univ.fr', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Sophie Laurent', 'admin', 1);

-- --------------------------------------------
-- Demo: cours, liaisons, emplois du temps, notes, devoirs, supports, annonce
-- --------------------------------------------
INSERT IGNORE INTO courses (id, code, name, coefficient, semester, class_name) VALUES
(1, 'INF301', 'Développement web', 4, 'S1', 'Master 1'),
(2, 'INF302', 'Systèmes distribués', 4, 'S1', 'Master 1');

INSERT IGNORE INTO course_teachers (course_id, teacher_id) VALUES (1, 2), (2, 2);
INSERT IGNORE INTO course_enrollments (course_id, student_id) VALUES (1, 1), (2, 1);

INSERT IGNORE INTO schedules (course_id, day_of_week, start_time, end_time, room) VALUES
(1, 'Lundi', '10:15:00', '12:15:00', 'Lab B203'),
(1, 'Vendredi', '08:00:00', '10:00:00', 'Lab B203'),
(2, 'Mardi', '09:00:00', '11:00:00', 'Salle A101');

INSERT IGNORE INTO grades (student_id, course_id, evaluation_type, grade, coefficient) VALUES
(1, 1, 'exam', 17.00, 4), (1, 2, 'exam', 15.50, 4);

INSERT IGNORE INTO assignments (id, course_id, title, assignment_type, due_date, points, created_by) VALUES
(1, 1, 'TP React - Composants', 'tp', '2026-02-15', 20, 2);

INSERT IGNORE INTO assignment_submissions (assignment_id, student_id, status) VALUES (1, 1, 'pending');

INSERT IGNORE INTO materials (course_id, title, file_type, file_path, created_by) VALUES
(1, 'Cours Ch.1 - Introduction', 'PDF', '/uploads/demo.pdf', 2);

INSERT IGNORE INTO announcements (title, content, priority, target, created_by) VALUES
('Bienvenue', 'Bienvenue sur le portail numérique universitaire.', 'medium', 'all', 3);
