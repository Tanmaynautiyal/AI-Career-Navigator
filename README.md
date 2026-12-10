# AI Career Navigator

An AI-powered career navigation platform built with **React + Vite + TypeScript + Tailwind CSS** on the frontend and **FastAPI + SQLAlchemy + SQLite/PostgreSQL + NetworkX + optional Google Gemini** on the backend.

## Architecture

```text
AI-Career-Navigator/
├── .env.example                 # Backend environment template
├── .gitignore
├── README.md
├── backend/
│   ├── alembic/                 # SQLite & PostgreSQL migrations
│   ├── alembic.ini
│   ├── pyproject.toml           # Pytest configuration
│   ├── requirements.txt
│   ├── app/
│   │   ├── main.py              # FastAPI app factory & lifespan
│   │   ├── api/                 # Dependencies & v1 endpoints (auth, resumes, career, health)
│   │   ├── core/                # Settings, logging, exceptions, scrypt/token security, rate limiter
│   │   ├── data/                # Structured career-role requirements JSON dataset
│   │   ├── db/                  # SQLAlchemy base, engine & session management
│   │   ├── models/              # ORM models (User, Resume, CareerProfile)
│   │   ├── repositories/        # Generic CRUD + domain repositories
│   │   ├── schemas/             # Pydantic v2 contracts
│   │   ├── services/            # Document parser, skill graph, Gemini + rule-based fallback
│   │   └── utils/               # Skill normalization & untrusted text sanitization
│   └── tests/                   # Automated pytest suite
└── frontend/
    ├── index.html               # Anti-flash theme loader & Google Fonts (Inter, Plus Jakarta Sans)
    ├── package.json
    ├── tailwind.config.ts       # Midnight Indigo light & dark design tokens
    ├── vite.config.ts           # /api proxy & vendor chunk splitting
    └── src/
        ├── assets/              # Brand SVG assets
        ├── components/          # Reusable UI primitives, charts (Recharts), roadmap (React Flow)
        ├── config/              # Constants, routes, theme palette, learning resources
        ├── hooks/               # useTheme, useAuth, useCareerSession, useAsync
        ├── layouts/             # PublicLayout & collapsible DashboardLayout
        ├── pages/               # 15 connected SaaS pages + 404
        ├── services/            # Centralized API client, authService, careerService
        ├── styles/              # Tailwind base & color-scheme rules
        ├── types/               # TypeScript API contracts
        └── utils/               # Validation, formatting & class-name helpers
```

## Running Locally

### 1. Environment Configuration
```powershell
Copy-Item .env.example .env
```
By default, `DATABASE_URL` uses SQLite (`sqlite:///./ai_career_navigator.db`). Set `GEMINI_API_KEY` only if you want optional Gemini enrichment (the app falls back to deterministic rule-based guidance automatically).

### 2. Backend (`.venv`)
```powershell
cd backend
..\.venv\Scripts\uvicorn.exe app.main:app --reload
```

### 3. Frontend
```powershell
cd frontend
npm install
npm run dev
```

### 4. Verification
```powershell
# Backend tests
cd backend
..\.venv\Scripts\python.exe -m pytest

# Frontend typecheck & production build
cd frontend
npm run build
```
