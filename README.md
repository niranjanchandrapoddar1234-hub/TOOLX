# ToolX

ToolX is a futuristic full-stack engineering workspace built as a modular React + Node platform. It combines a natural-language smart solver with interactive electrical tools, a resistor color lab, a circuit builder, an electronics lab, a math engine, a formula library, practice challenges, and a progress dashboard.

## Structure

- `frontend/` React application with the interactive UI
- `backend/` Express API and modular engineering engines
- `database/` PostgreSQL schema and seed data

## Frontend

```bash
cd frontend
npm start
```

The frontend is configured with a proxy to `http://localhost:4000`.

## Backend

```bash
cd backend
npm install
npm start
```

Server entry point:

- `backend/server.js`

Main routes:

- `POST /api/solve`
- `GET /api/formulas`
- `GET /api/challenges/daily`
- `GET /api/challenges/leaderboard`
- `GET /api/dashboard/summary`
- `POST /api/auth/login`
- `POST /api/auth/signup`

## Database

Use the SQL files in `database/` to initialize PostgreSQL:

- `database/schema.sql`
- `database/seed.sql`

## Verification

- Frontend production build succeeds with `npm run build`
- Frontend tests pass with `npm test -- --watchAll=false --runInBand`
- Backend JavaScript files pass `node --check`
