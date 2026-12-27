# AgriTwin AI

Intelligent Agricultural Digital Twin for climate-resilient crop production — built with **Next.js 16 (React 19, TypeScript, Tailwind CSS 4, Three.js)** and **FastAPI (SQLAlchemy, Scikit-learn, PyJWT, optional Gemini & gTTS)**.

## Repository Structure

- `.` — Next.js 16 frontend (ready for Vercel or Docker standalone)
- `backend/` — FastAPI scientific backend with 57 REST endpoints (ready for Render, Railway, or Docker)
- `render.yaml` — One-click Render Blueprint for `agritwin-api`
- `vercel.json` — Vercel build configuration for the frontend
- `Dockerfile` / `backend/Dockerfile` / `docker-compose.yml` — Containerized full-stack setup

---

## Local Development

### 1. Backend (FastAPI)

```powershell
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
python run.py
```

- API: `http://localhost:8000`
- Swagger Docs: `http://localhost:8000/docs`
- Health Check: `http://localhost:8000/api/health`

### 2. Frontend (Next.js)

```powershell
npm ci
copy .env.example .env.local
npm run dev
```

- App: `http://localhost:3000`

---

## Deployment

### Option A: Vercel (Frontend) + Render (Backend) — Recommended

1. **Deploy the Backend on Render**
   - Go to [Render](https://render.com) → **New → Blueprint** and select this GitHub repository.
   - Render detects `render.yaml` and creates `agritwin-api` from `backend/`.
   - `JWT_SECRET` is generated automatically.
   - Optional environment variables you can add:
     - `DATABASE_URL` — PostgreSQL URL (Render Postgres, Supabase, or Neon). Leave blank to use SQLite.
     - `CORS_ORIGINS` — Your production frontend URL (e.g. `https://agritwin.vercel.app`). `*.vercel.app` preview URLs are allowed via `CORS_ORIGIN_REGEX`.
     - `GEMINI_API_KEY` — Optional, enables Gemini-powered Kisan Mitra AI responses.
     - `SARVAM_API_KEY` — Optional, enables Sarvam AI voice features.
   - Note the deployed backend URL (e.g. `https://agritwin-api.onrender.com`).

2. **Deploy the Frontend on Vercel**
   - Go to [Vercel](https://vercel.com) → **New Project** and import this GitHub repository.
   - Leave **Root Directory** as `.` (Vercel reads `vercel.json` automatically).
   - Add Environment Variable:
     - `NEXT_PUBLIC_API_URL` = your Render backend URL (e.g. `https://agritwin-api.onrender.com`)
   - Click **Deploy**.

3. **Finalize CORS**
   - Set `CORS_ORIGINS` on Render to your final Vercel production URL (comma-separated if multiple) and redeploy if needed.

> **Railway / Heroku note:** `backend/Procfile` is included for platforms that auto-detect a `Procfile` (`rootDir: backend`).

### Option B: Docker Compose (Self-Hosted / Cloud VM)

```bash
cp .env.example .env
cp backend/.env.example backend/.env
# Edit backend/.env with a strong JWT_SECRET and any optional keys
docker compose up --build -d
```

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8000`
- SQLite data persists in the named Docker volume `agritwin_data`.

---

## Environment Variables

### Frontend (`.env.example`)
| Variable | Description | Default |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL of the deployed FastAPI backend | `http://localhost:8000` |

### Backend (`backend/.env.example`)
| Variable | Description | Default |
|---|---|---|
| `ENVIRONMENT` | `development` or `production` | `development` |
| `HOST` | Bind address for `run.py` | `0.0.0.0` |
| `PORT` | Server port | `8000` |
| `RELOAD` | Auto-reload on file changes | `true` in dev, `false` in prod |
| `JWT_SECRET` | Strong random secret for JWT signing | dev fallback (warns in prod) |
| `JWT_EXPIRATION_HOURS` | Access token lifetime in hours | `24` |
| `CORS_ORIGINS` | Comma-separated allowed origins | `http://localhost:3000,http://127.0.0.1:3000` |
| `CORS_ORIGIN_REGEX` | Optional regex for preview origins | unset |
| `DATABASE_URL` | PostgreSQL connection string (`postgres://` / `postgresql://` auto-normalized for `psycopg`) | SQLite fallback |
| `SQLITE_DB_PATH` | Custom SQLite file path when `DATABASE_URL` is unset | `backend/agritwin.db` |
| `GEMINI_API_KEY` | Optional Gemini API key for Voice Agronomist | unset |
| `SARVAM_API_KEY` | Optional Sarvam API key | unset |

---

## Demo Accounts (Seeded Automatically)

- **Farmer:** `farmer@agritwin.ai` / `AgriTwin@2026`
- **Agronomist:** `agronomist@agritwin.ai` / `AgriTwin@2026`
- **Admin:** `admin@agritwin.ai` / `AgriTwin@2026`

---

## Scripts

```powershell
npm run dev        # Start Next.js dev server
npm run typecheck  # TypeScript check
npm run lint       # ESLint check
npm run build      # Production build
npm start          # Start production Next.js server
```
