<<<<<<< HEAD
# Portail Numérique Universitaire

Application MVC (Express + EJS + MySQL) : espaces **Étudiant**, **Enseignant**, **Administrateur**.

## Lancer le projet

1. **MySQL**  
   - Ouvrir phpMyAdmin, créer la base ou exécuter le script SQL (voir ci‑dessous).

2. **Variables d’environnement**  
   - Copier `.env.example` en `.env` à la racine.  
   - Renseigner `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`.

3. **Backend**  
   - `cd server`  
   - `npm install`  
   - `npm start` (ou `npm run dev` avec nodemon)

4. **Accès**  
   - Web : http://localhost:5000/login  
   - API : http://localhost:5000/api  
   - Santé : http://localhost:5000/health  

## Connexion (après import du SQL)

- **Mot de passe commun** : `password`
- **Étudiant** : `marie.dupont@univ.fr` → rôle **student**
- **Enseignant** : `j.martin@univ.fr` → rôle **teacher**
- **Admin** : `sophie.laurent@univ.fr` → rôle **admin**

Choisir le rôle sur la page de login, puis saisir email + mot de passe.

## Structure

- `server/` : Express, EJS, routes API + web, contrôleurs, middleware.  
- `public/css/style.css` : Bootstrap 5 + styles custom (design type Figma).  
- `server/views/` : EJS (login, student, teacher, admin).  
- `database/` : `schema.sql`, `schema-phpmyadmin.sql` (script complet pour phpMyAdmin).

## SQL pour phpMyAdmin

Le fichier **`database/schema-phpmyadmin.sql`** contient tout le script (tables + seeds + démo).  
Ouvrir phpMyAdmin → onglet SQL → coller le contenu → Exécuter.
=======
# Portail_Num-rique_Univ
>>>>>>> 47168590ed72d47e695967b243d3ed743d51dd29
