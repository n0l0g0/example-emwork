# Monthly Income/Expense Tracker

Tech stack:
- Backend: Node.js + Express
- Frontend: React (Vite)
- Database: MySQL (Docker)

## Prerequisites
- Node.js >= 18
- Docker + docker-compose

## 1. Start MySQL in Docker

```bash
cd testing
docker-compose up -d
```

Database config (see `backend/src/db.ts`):
- Host: `localhost`
- Port: `3306`
- Database: `expense_db`
- User: `appuser`
- Password: `apppass`

## 2. Backend setup

```bash
cd backend
npm install
npm run dev
```

Endpoints (base URL: `http://localhost:4000`):
- `POST /transactions`
- `GET /transactions?month=YYYY-MM`
- `PUT /transactions/:id`
- `DELETE /transactions/:id`
- `GET /reports/summary?month=YYYY-MM`

## 3. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The app will run on `http://localhost:5173` (default Vite port) and talk to backend `http://localhost:4000`.

