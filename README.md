# Personal Expense Tracker
React (Vite) + Node/Express + Supabase (PostgreSQL)

## Run locally
1. Run `backend/schema.sql` in the Supabase SQL Editor.
2. Backend: `cd backend`, copy `.env.example` to `.env`, fill in the keys, then `npm install` and `npm start`.
3. Frontend: `cd frontend`, copy `.env.example` to `.env`, then `npm install` and `npm run dev`.

## API
GET /api/expenses, GET /api/expenses/:id, POST /api/expenses, PUT|PATCH /api/expenses/:id, DELETE /api/expenses/:id
