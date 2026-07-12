# KalpForge

KalpForge is a premium collectible studio website.

## Stack

### Frontend
- React
- TypeScript
- Vite
- React Router

### Backend
- Flask
- SQLAlchemy
- Flask Blueprints

### Database
- Development: SQLite
- Production: PostgreSQL

---

## Project Structure

```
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
│   │   └── styles/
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
└── docker-compose.yml
```

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- Python (v3.8+)

### Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the environment file:
   ```bash
   copy .env.example .env
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. The application will be running at `http://localhost:3000`.

### Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # Windows:
   .\venv\Scripts\activate
   # Linux/macOS:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Copy the environment file:
   ```bash
   copy .env.example .env
   ```
5. Initialize and seed the database:
   ```bash
   python init_db.py
   ```
   *This command creates the SQLite database file (`instance/kalpforge.db`), creates all tables, and seeds the Mahabharata Series collection, collectibles, default studio settings, and a default admin user:*
   - **Default Admin Username**: `admin`
   - **Default Admin Password**: `adminpassword`

6. Run the server:
   ```bash
   python run.py
   ```
7. The API will be available at `http://localhost:5000`.
