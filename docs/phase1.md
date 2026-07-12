You are a Senior Full-Stack Software Engineer.

Your task is ONLY to scaffold the KalpForge V1 project.

IMPORTANT:
Do NOT build any features yet.
Do NOT implement database models.
Do NOT create API endpoints.
Do NOT build page content.

Only create the project structure, configuration, and boilerplate.

====================================================
PROJECT
====================================================

Project Name:
KalpForge

KalpForge is a premium collectible studio website.

The website is NOT an ecommerce marketplace.

Stack

Frontend
- React
- TypeScript
- Vite
- React Router

Backend
- Flask
- SQLAlchemy
- Flask Blueprints

Database

Development:
SQLite

Production:
PostgreSQL

====================================================
PROJECT STRUCTURE
====================================================

Create the following structure:

kalpforge/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── router/
│   │   ├── styles/
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── .env.example
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── config/
│   │   ├── extensions.py
│   │   ├── __init__.py
│   │   └── app.py
│   │
│   ├── requirements.txt
│   ├── run.py
│   └── .env.example
│
├── docs/
│
├── README.md
│
├── .gitignore
│
└── docker-compose.yml (optional placeholder only)

====================================================
SETUP
====================================================

Frontend

Configure:

- Vite
- React
- TypeScript
- React Router

Backend

Configure:

- Flask
- SQLAlchemy
- Flask-CORS
- python-dotenv

Prepare the application factory pattern.

Configure Blueprints.

Configure SQLAlchemy.

Do not create models yet.

====================================================
ENVIRONMENT FILES
====================================================

Frontend .env.example

Include:

VITE_API_URL=http://localhost:5000/api

Backend .env.example

Include:

SECRET_KEY=

DATABASE_URL=

FLASK_ENV=development

====================================================
ROUTING
====================================================

Frontend

Create empty routes for:

/

/about

/collections

/collections/:slug

/community

/contact

Create placeholder pages that simply display the page title.

Backend

Register empty Blueprints.

Do not implement routes.

====================================================
CODE QUALITY
====================================================

Use clean naming.

Use TypeScript everywhere.

Keep files modular.

Add comments only where they improve understanding.

====================================================
DO NOT IMPLEMENT
====================================================

No database models.

No REST APIs.

No forms.

No authentication.

No business logic.

No styling beyond minimal placeholders.

No page content.

No admin functionality.

No database migrations.

====================================================
OUTPUT
====================================================

Generate the complete folder structure and all boilerplate files necessary so the frontend and backend both start successfully with placeholder pages.