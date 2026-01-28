# Plan – Portail Numérique Universitaire (MVC + MySQL)

## 1. Vue d’ensemble du projet

- **Frontend actuel** : React (TypeScript), Vite, Tailwind, shadcn/ui, Recharts.  
- **Objectif** :  
  - Adopter une architecture **MVC** côté backend.  
  - Utiliser **MySQL** comme base de données.  
  - Avoir **au moins 5 fonctionnalités qui fonctionnent** dans chaque espace : **Étudiant**, **Enseignant**, **Administrateur**.

---

## 2. Architecture MVC (backend)

Structure proposée pour le serveur Node.js (Express) :

```
server/
├── server.js                 # Point d'entrée, config Express, CORS, routes
├── config/
│   └── database.js           # Connexion MySQL (pool)
├── controllers/
│   ├── authController.js     # Login, logout, session
│   ├── studentController.js  # Étudiant
│   ├── teacherController.js  # Enseignant
│   ├── adminController.js    # Administrateur
│   ├── coursesController.js  # Cours (partagé)
│   ├── assignmentsController.js
│   ├── gradesController.js
│   ├── scheduleController.js
│   ├── materialsController.js
│   ├── messagesController.js
│   ├── requestsController.js # Demandes administratives
│   ├── attendanceController.js
│   ├── announcementsController.js
│   └── usersController.js
├── models/
│   ├── User.js
│   ├── Course.js
│   ├── Grade.js
│   ├── Assignment.js
│   ├── Schedule.js
│   ├── Material.js
│   ├── Message.js
│   ├── Request.js
│   ├── Attendance.js
│   ├── Announcement.js
│   └── ...
├── views/                    # Optionnel si on garde React ; sinon templates EJS
│   └── (vide si API seule)
└── routes/
    ├── index.js              # Agrège toutes les routes
    ├── auth.js
    ├── student.js
    ├── teacher.js
    ├── admin.js
    ├── courses.js
    ├── assignments.js
    └── ...
```

- **Models** : requêtes SQL (brutes ou via un ORM/query builder), logique métier minimale.  
- **Controllers** : appels aux models, validation, réponses JSON.  
- **Routes** : définition des endpoints et liaison aux controllers.  
- **Views** : le frontend React reste la “vue” ; le backend expose une **API REST** uniquement.

---

## 3. Base de données MySQL

### 3.1 Tables principales (schéma conceptuel)

| Table | Description |
|-------|-------------|
| `users` | Utilisateurs (étudiants, enseignants, admins) |
| `departments` | Départements (Informatique, Gestion, Droit, Langues) |
| `courses` | Cours (nom, code, coefficient, semestre, etc.) |
| `course_enrollments` | Inscription étudiant → cours |
| `course_teachers` | Attribution enseignant → cours |
| `grades` | Notes (étudiant, cours, évaluation, note, coefficient) |
| `assignments` | Devoirs (cours, titre, type, date limite, points) |
| `assignment_submissions` | Rendu étudiant (devoir, étudiant, statut, note, fichier) |
| `schedules` | Créneaux (cours, jour, heure début/fin, salle) |
| `materials` | Supports de cours (cours, titre, type, chemin fichier, date) |
| `messages` | Messages (expéditeur, destinataire, objet, corps, lu) |
| `administrative_requests` | Demandes (étudiant, type, statut, priorité, message) |
| `attendances` | Présences (étudiant, cours, date, présent, justifié) |
| `announcements` | Annonces (titre, contenu, priorité, destinataires, date) |
| `journal_entries` | Cahier des textes (cours, date, titre, contenu, travail à faire) |

### 3.2 Schéma SQL détaillé

```sql
-- ============================================
-- PORTAL NUMERIQUE UNIVERSITAIRE - MySQL
-- ============================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- --------------------------------------------
-- Départements
-- --------------------------------------------
CREATE TABLE departments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- --------------------------------------------
-- Utilisateurs (étudiants, enseignants, admins)
-- --------------------------------------------
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  external_id VARCHAR(20) UNIQUE NOT NULL COMMENT 'STU001, TCH001, ADM001',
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

-- --------------------------------------------
-- Cours
-- --------------------------------------------
CREATE TABLE courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(200) NOT NULL,
  coefficient INT DEFAULT 1,
  semester ENUM('S1','S2') NOT NULL,
  class_name VARCHAR(50) NULL COMMENT 'Master 1, L3, etc.',
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Enseignant ↔ Cours (N-N)
CREATE TABLE course_teachers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  teacher_id INT NOT NULL,
  UNIQUE KEY uk_course_teacher (course_id, teacher_id),
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  FOREIGN KEY (teacher_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Étudiant ↔ Cours (N-N)
CREATE TABLE course_enrollments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  student_id INT NOT NULL,
  enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uk_course_student (course_id, student_id),
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE
);

-- --------------------------------------------
-- Notes
-- --------------------------------------------
CREATE TABLE grades (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  course_id INT NOT NULL,
  assignment_id INT NULL COMMENT 'Si note liée à un devoir',
  evaluation_type ENUM('exam','td','tp','project','other') DEFAULT 'other',
  grade DECIMAL(5,2) NOT NULL,
  coefficient INT DEFAULT 1,
  status ENUM('draft','validated') DEFAULT 'validated',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

-- --------------------------------------------
-- Devoirs
-- --------------------------------------------
CREATE TABLE assignments (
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

-- Rendu des devoirs
CREATE TABLE assignment_submissions (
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

-- --------------------------------------------
-- Emplois du temps
-- --------------------------------------------
CREATE TABLE schedules (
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

-- --------------------------------------------
-- Supports de cours
-- --------------------------------------------
CREATE TABLE materials (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NULL,
  file_type VARCHAR(20) NULL COMMENT 'PDF, ZIP, etc.',
  file_path VARCHAR(500) NOT NULL,
  file_size_mb DECIMAL(10,2) NULL,
  created_by INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
);

-- --------------------------------------------
-- Messages
-- --------------------------------------------
CREATE TABLE messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sender_id INT NOT NULL,
  recipient_id INT NULL COMMENT 'user id, or NULL if sent to course',
  course_id INT NULL COMMENT 'if broadcast to course',
  subject VARCHAR(255) NOT NULL,
  body TEXT NOT NULL,
  is_read TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (recipient_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE SET NULL
);

-- --------------------------------------------
-- Demandes administratives
-- --------------------------------------------
CREATE TABLE administrative_requests (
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

-- --------------------------------------------
-- Présences / Émargement
-- --------------------------------------------
CREATE TABLE attendances (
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

-- --------------------------------------------
-- Annonces
-- --------------------------------------------
CREATE TABLE announcements (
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

-- --------------------------------------------
-- Cahier des textes (journal)
-- --------------------------------------------
CREATE TABLE journal_entries (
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
```

Ce script définit toutes les tables nécessaires pour les fonctionnalités listées plus bas. Tu peux l’exécuter dans MySQL (Workbench, CLI, etc.) pour créer la base.

---

## 4. Fonctionnalités par section (au moins 5 chacune)

### 4.1 Étudiant (5+ fonctionnalités qui “marchent”)

| # | Fonctionnalité | Description | Endpoints principaux |
|---|----------------|-------------|----------------------|
| 1 | **Consulter mes notes** | Liste des notes par cours, moyenne générale, relevé | `GET /api/student/grades`, `GET /api/student/grades/summary` |
| 2 | **Emploi du temps** | Planning des cours de la semaine | `GET /api/student/schedule` |
| 3 | **Devoirs** | Liste des devoirs, rendre un devoir, voir statut/note | `GET /api/student/assignments`, `POST /api/student/assignments/:id/submit` |
| 4 | **Supports de cours** | Liste des documents par cours, téléchargement | `GET /api/student/materials`, `GET /api/student/materials/:id/download` |
| 5 | **Demandes administratives** | Créer une demande, suivre l’état (en attente, approuvée, refusée) | `POST /api/student/requests`, `GET /api/student/requests` |
| 6 | **Annonces** | Voir les annonces (priorité, date) | `GET /api/student/announcements` |

Les appels seront faits depuis `StudentDashboard` (onglets Notes, Emploi du temps, Devoirs, Supports, Demandes, Annonces).

---

### 4.2 Enseignant (5+ fonctionnalités qui “marchent”)

| # | Fonctionnalité | Description | Endpoints principaux |
|---|----------------|-------------|----------------------|
| 1 | **Créer / publier un devoir** | Ajouter un devoir à un cours (titre, type, date limite, points) | `POST /api/teacher/assignments` |
| 2 | **Saisir les notes** | Saisie notes par cours / évaluation, enregistrement | `GET /api/teacher/courses/:id/students`, `POST /api/teacher/grades` |
| 3 | **Émargement** | Marquer présence/absence par cours et date, historique | `POST /api/teacher/attendance`, `GET /api/teacher/attendance?course=&date=` |
| 4 | **Déposer des supports** | Ajouter un document à un cours (titre, type, fichier) | `POST /api/teacher/materials` |
| 5 | **Cahier des textes** | Saisir une séance (cours, date, titre, contenu, travail à faire) | `POST /api/teacher/journal`, `GET /api/teacher/journal?course=` |
| 6 | **Lister / corriger les devoirs** | Voir les rendus, télécharger, mettre une note | `GET /api/teacher/assignments`, `GET /api/teacher/assignments/:id/submissions`, `PATCH /api/teacher/submissions/:id` |

Les appels seront faits depuis `TeacherDashboard` (Devoirs, Notes, Émargement, Cours/Supports, Cahier des textes).

---

### 4.3 Administrateur (5+ fonctionnalités qui “marchent”)

| # | Fonctionnalité | Description | Endpoints principaux |
|---|----------------|-------------|----------------------|
| 1 | **Gestion des utilisateurs** | CRUD utilisateurs (étudiant, enseignant, admin), filtre par rôle/département | `GET /api/admin/users`, `POST /api/admin/users`, `PATCH /api/admin/users/:id`, `DELETE /api/admin/users/:id` |
| 2 | **Gestion des cours** | CRUD cours, assignation enseignant, coefficient, semestre | `GET /api/admin/courses`, `POST /api/admin/courses`, `PATCH /api/admin/courses/:id` |
| 3 | **Traiter les demandes** | Liste demandes, filtre par statut/priorité, approuver/refuser | `GET /api/admin/requests`, `PATCH /api/admin/requests/:id` (status, processed_by) |
| 4 | **Contrôle des absences** | Liste des absences, filtre par département/période, marquer justifiée | `GET /api/admin/absences`, `PATCH /api/admin/absences/:id` (is_justified) |
| 5 | **Annonces** | Créer / modifier / supprimer des annonces (priorité, destinataires) | `POST /api/admin/announcements`, `GET /api/admin/announcements`, `PATCH /api/admin/announcements/:id`, `DELETE /api/admin/announcements/:id` |
| 6 | **Tableau de bord / stats** | Stats agrégées (effectifs, présence, demandes en attente) | `GET /api/admin/stats` |

Les appels seront faits depuis `AdminDashboard` (Utilisateurs, Cours, Demandes, Absences, Annonces, Tableau de bord).

---

## 5. Authentification et rôles

- **Login** : `POST /api/auth/login`  
  - Body : `{ "email", "password", "role" }`  
  - Réponse : `{ "user": { id, external_id, full_name, email, role }, "token": "..." }`  
- Utiliser un **JWT** (ou session) pour sécuriser les routes.  
- Chaque route `/api/student/*`, `/api/teacher/*`, `/api/admin/*` vérifie que `user.role` correspond.

---

## 6. `server.js` et dépendances

### 6.1 Fichier `server.js` (résumé)

```js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const routes = require('./routes');
const { initPool } = require('./config/database');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files for uploads (e.g. materials, assignment submissions)
app.use('/uploads', express.static('uploads'));

app.use('/api', routes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

initPool()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('Database connection failed:', err);
    process.exit(1);
  });
```

### 6.2 Dépendances Node (backend)

```json
{
  "name": "portail-api",
  "version": "1.0.0",
  "scripts": {
    "start": "node server/server.js",
    "dev": "nodemon server/server.js"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "express": "^4.18.2",
    "jsonwebtoken": "^9.0.2",
    "mysql2": "^3.6.5",
    "multer": "^1.4.5-lts.1",
    "bcryptjs": "^2.4.3"
  },
  "devDependencies": {
    "nodemon": "^3.0.2"
  }
}
```

### 6.3 Variables d’environnement (`.env`)

```env
PORT=5000
FRONTEND_URL=http://localhost:5173

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=portail_universitaire

JWT_SECRET=your_super_secret_key_change_in_production
```

---

## 7. Démarrage rapide (backend)

1. **MySQL**  
   - Créer la base : `CREATE DATABASE portail_universitaire;`  
   - Exécuter le schéma : `mysql -u root -p portail_universitaire < database/schema.sql`

2. **Variables d’environnement**  
   - Copier `.env.example` vers `.env` à la racine du projet.  
   - Renseigner `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`.

3. **Dépendances et seed**  
   - `cd server && npm install`  
   - `npm run seed` (crée les utilisateurs de test).

4. **Lancer l’API**  
   - `npm start` ou `npm run dev` depuis `server/`.  
   - API : `http://localhost:5000`.  
   - Santé : `GET http://localhost:5000/health`.

5. **Utilisateurs de test**  
   - Étudiant : `marie.dupont@univ.fr` / `password123` / rôle `student`.  
   - Enseignant : `j.martin@univ.fr` / `password123` / rôle `teacher`.  
   - Admin : `sophie.laurent@univ.fr` / `password123` / rôle `admin`.

6. **Login API**  
   - `POST /api/auth/login`  
   - Body : `{ "email": "marie.dupont@univ.fr", "password": "password123", "role": "student" }`  
   - Réponse : `{ "user": { ... }, "token": "..." }`.  
   - Utiliser le header `Authorization: Bearer <token>` pour les routes protégées.

---

## 8. Ce qu’il te reste à faire

1. **Créer la base MySQL**  
   - Créer une base `portail_universitaire`.  
   - Exécuter le script SQL ci‑dessus.

2. **Mettre en place le backend**  
   - Créer le dossier `server/` avec la structure MVC.  
   - Implémenter `config/database.js`, `server.js`, puis les routes et controllers par ressource (auth, student, teacher, admin, etc.).  
   - Ajouter les **5+ fonctionnalités** par section en suivant les endpoints du plan.

3. **Connecter le frontend**  
   - Dans `LoginPage`, appeler `POST /api/auth/login` au lieu du mock.  
   - Stocker le JWT (localStorage ou cookie) et l’envoyer (header `Authorization`) sur chaque requête.  
   - Dans les dashboards, remplacer les mock data par des `fetch`/`axios` vers les endpoints listés.

4. **Upload de fichiers**  
   - Utiliser `multer` pour `materials`, `assignment_submissions`, pièces jointes des demandes.  
   - Enregistrer les chemins en base (`file_path`, `attachment_path`).

5. **Tests**  
   - Vérifier chaque flux (login, notes, emploi du temps, devoirs, demandes, etc.) pour **Étudiant**, **Enseignant**, **Administrateur**.

---

## 9. Résumé des fichiers créés / à modifier

| Fichier | Statut |
|---------|--------|
| `server/server.js` | Créé |
| `server/config/database.js` | Créé |
| `server/routes/index.js`, `auth.js`, `student.js`, `teacher.js`, `admin.js` | Créés |
| `server/controllers/authController.js`, `studentController.js`, `teacherController.js`, `adminController.js` | Créés |
| `server/middleware/auth.js` | Créé |
| `server/package.json` | Créé |
| `server/scripts/seed-users.js` | Créé |
| `database/schema.sql` | Créé |
| `.env.example` | Créé |
| `uploads/.gitkeep` | Créé |
| `.env` | À créer à partir de `.env.example` (ne pas committer) |
| `src/app/components/LoginPage.tsx` | À modifier → appels `POST /api/auth/login` |
| `src/app/components/StudentDashboard.tsx` | À modifier → appels API (notes, EDT, devoirs, materials, requests, annonces) |
| `src/app/components/TeacherDashboard.tsx` | À modifier → appels API (devoirs, notes, émargement, supports, cahier) |
| `src/app/components/AdminDashboard.tsx` | À modifier → appels API (users, cours, demandes, absences, annonces) |

---

En suivant ce plan, tu obtiendras un **portail MVC avec MySQL** et **au moins 5 fonctionnalités opérationnelles** dans chaque section (Étudiant, Enseignant, Administrateur). Si tu veux, on peut détailler l’implémentation fichier par fichier (par ex. `server.js` complet, un controller type, ou les appels API côté React).
