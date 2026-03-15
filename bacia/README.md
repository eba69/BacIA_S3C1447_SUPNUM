# 🎓 BacIA — Application Web d'Aide au Baccalauréat

**SupNum Coding Challenge S3C'1447 — Défi N°4 — Alfa Conseil**

> Application web intelligente pour aider les élèves à préparer le baccalauréat mauritanien (Séries C & D) avec l'IA.

---

## 🚀 Démarrage rapide

### Option 1 — Sans Docker (développement)

**Prérequis :** Node.js 20+, MySQL 8.0

```bash
# 1. Backend
cd backend
npm install
# Configurer .env (voir ci-dessous)
node seed.js        # Créer les tables + données de demo
npm run dev         # Démarre sur http://localhost:5000

# 2. Frontend (nouveau terminal)
cd frontend
npm install
npm start           # Démarre sur http://localhost:3000
```

### Option 2 — Avec Docker

```bash
# Copier et configurer l'environnement
cp backend/.env.example backend/.env
# Ajouter votre ANTHROPIC_API_KEY dans backend/.env

docker-compose up --build
# Application disponible sur http://localhost:3000
```

---

## 🔑 Compte de démonstration

| Champ | Valeur |
|-------|--------|
| Email | `demo` |
| Mot de passe | `demo` |

**Compte admin :**
| Email | `admin@bacia.mr` |
| Mot de passe | `admin123` |

---

## ⚙️ Configuration `.env` (backend)

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=bacia_db
DB_USER=root
DB_PASSWORD=password
JWT_SECRET=bacia_supnum_s3c_secret_2026
JWT_EXPIRE=7d
ANTHROPIC_API_KEY=your_anthropic_api_key_here   # <-- IMPORTANT
NODE_ENV=development
```

> 🔑 Obtenez une clé API gratuite sur : https://console.anthropic.com

---

## 📁 Structure du projet

```
bacia/
├── backend/
│   ├── config/database.js       # Connexion MySQL
│   ├── controllers/
│   │   ├── authController.js    # Login, register, profil
│   │   ├── coursController.js   # CRUD cours
│   │   ├── quizController.js    # Quiz + score
│   │   ├── aiController.js      # Assistant IA (Anthropic)
│   │   └── planningController.js
│   ├── models/
│   │   ├── User.js
│   │   └── index.js             # Cours, Quiz, Progress, Planning, Chat
│   ├── routes/                  # Routes REST
│   ├── middleware/auth.js       # JWT middleware
│   ├── server.js                # Point d'entrée
│   ├── seed.js                  # Données de démo
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.js         # Connexion / Inscription
│   │   │   ├── Dashboard.js     # Tableau de bord
│   │   │   ├── Cours.js         # Liste des cours
│   │   │   ├── CoursDetail.js   # Contenu d'un cours
│   │   │   ├── Quiz.js          # Quiz interactifs
│   │   │   ├── Assistant.js     # Chat IA
│   │   │   ├── Planning.js      # Calendrier
│   │   │   ├── Performances.js  # Stats
│   │   │   └── Profil.js
│   │   ├── components/Layout.js # Sidebar + navigation
│   │   └── context/AuthContext.js
│   └── Dockerfile
└── docker-compose.yml
```

---

## 🎯 Fonctionnalités

| Module | Description |
|--------|-------------|
| 🔐 Auth | Inscription/connexion, JWT, profils Serie C/D |
| 📚 Cours | Bibliothèque Maths, Physique, Sc. Naturelles |
| 🎯 Quiz | Questions interactives, feedback immédiat, score |
| 🤖 IA | Assistant Anthropic Claude — réponses pédagogiques |
| 📅 Planning | Calendrier de révision hebdomadaire |
| 📊 Performances | Suivi progression, taux de réussite, points |

---

## 🔌 API REST

| Route | Méthode | Description |
|-------|---------|-------------|
| `/api/auth/login` | POST | Connexion (email: demo, password: demo) |
| `/api/auth/register` | POST | Inscription |
| `/api/cours` | GET | Liste des cours |
| `/api/quiz?matiere=Maths` | GET | Questions quiz |
| `/api/quiz/answer` | POST | Soumettre une réponse |
| `/api/ai/chat` | POST | Message à l'assistant IA |
| `/api/planning` | GET/POST | Planning de révision |

---

## 🏆 SupNum S3C'1447

- **Challenge :** Défi N°4 — Alfa Conseil
- **Thème :** Développement d'une Application Web d'Aide à la préparation du baccalauréat avec l'IA
- **Matieres :** Maths, Physique, Sciences Naturelles (Séries C & D)
- **Stack :** React.js + Node.js + MySQL + Anthropic Claude AI

---

## 📝 Licence

Projet réalisé dans le cadre du SupNum Coding Challenge S3C'1447.
