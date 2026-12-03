# Ezznotes — Capture. Organize. Remember.

React + Vite + Tailwind frontend, Express + MongoDB (Mongoose) backend, JWT auth.

## Run on Replit
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas) and allow access from anywhere (0.0.0.0/0). Replit has no built-in MongoDB.
2. In Replit **Secrets**, add `MONGODB_URI` (your Atlas connection string, ending in `/ezznotes`) and `JWT_SECRET` (any long random string).
3. Press **Run**. This installs dependencies, then starts the API (port 5000) and the web app (port 5173). Vite proxies `/api` to the API.

## Run locally
```bash
npm install && npm run install:all
cp server/.env.example server/.env   # then fill in the values
npm run dev                          # open http://localhost:5173
```

## Structure
- `server/` — `models/` (User, Note, Category), `routes/` (auth, notes, categories), `middleware/auth.js` (JWT)
- `client/src/` — `pages/`, `components/`, `context/` (auth, theme, toasts), `api.js` (all API calls)

## API
`POST /api/auth/register|login`, `GET /api/auth/me`, `GET|POST /api/notes`, `GET|PUT|DELETE /api/notes/:id`, `GET|POST /api/categories`, `DELETE /api/categories/:id`.
Every notes/categories query is scoped to the logged-in user's id.
