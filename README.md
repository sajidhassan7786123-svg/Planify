# Planify — AI Goal Planner

A full-stack AI-powered goal planning app. Enter your goal, answer a few questions, and get a personalized dashboard with task tracking and live progress.

## Project Structure

```
planify/
├── backend/              ← Node.js + Express API (deploy to Railway)
│   ├── server.js
│   ├── .env              ← YOU CREATE THIS (see below)
│   ├── .env.example
│   ├── railway.json      ← Railway deployment config
│   ├── Procfile          ← Fallback start command
│   └── package.json
├── frontend/             ← React + Vite app (deploy to Vercel)
│   ├── src/
│   │   ├── pages/        ← GoalInput, Questions, Dashboard
│   │   ├── components/   ← ProgressChart, TaskDetailModal
│   │   └── utils/        ← authStorage, config
│   ├── vercel.json       ← Vercel SPA routing config
│   ├── .env.example      ← Frontend env var template
│   └── package.json
├── planify_license_keys.txt
├── .gitignore
└── README.md
```

---

## Local Setup

### Prerequisites

- Node.js 18+ and npm
- A [Groq API Key](https://console.groq.com) (free)

### 1. Backend setup

```bash
cd planify/backend
npm install
```

Create a `.env` file in the `backend/` folder:

```
GROK_API_KEY=your_groq_api_key_here
PORT=3001
```

### 2. Frontend setup

```bash
cd planify/frontend
npm install
```

No `.env` needed locally — the Vite dev server proxies `/api` to `http://localhost:3001` automatically.

---

## Running Locally

You need **two terminals** open simultaneously:

**Terminal 1 — Backend:**
```bash
cd planify/backend
npm run dev
```
You should see: `✅ Planify backend running on http://localhost:3001`

Verify the health check:
```bash
curl http://localhost:3001/health
# → {"status":"ok","timestamp":"..."}
```

**Terminal 2 — Frontend:**
```bash
cd planify/frontend
npm run dev
```
You should see: `Local: http://localhost:5173`

Then open **http://localhost:5173** in your browser.

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check (Railway) |
| POST | `/api/validate-key` | Validate license key |
| POST | `/api/start` | Start Q&A with first question |
| POST | `/api/question` | Get next question or DONE |
| POST | `/api/generate-plan` | Generate full plan JSON |
| POST | `/api/ai-suggestion` | Get real-time AI advice |

---

## Deploying to Railway (Backend)

1. Go to [railway.app](https://railway.app) and create a new project.
2. Click **"Deploy from GitHub repo"** and select your repository.
3. Set the **Root Directory** to `backend`.
4. Railway will auto-detect the `railway.json` / `Procfile` and run `node server.js`.
5. In **Variables**, add:

   | Variable | Value |
   |---|---|
   | `GROK_API_KEY` | `your_groq_api_key_here` |
   | `PORT` | Railway sets this automatically |

6. After deploy, copy the generated Railway URL (e.g. `https://planify-backend-production.up.railway.app`).

---

## Deploying to Vercel (Frontend)

1. Go to [vercel.com](https://vercel.com) and import your GitHub repository.
2. Set the **Root Directory** to `frontend`.
3. Vercel auto-detects Vite — confirm these settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. In **Environment Variables**, add:

   | Variable | Value |
   |---|---|
   | `VITE_API_URL` | Your Railway backend URL (e.g. `https://planify-backend-production.up.railway.app`) |

5. Click **Deploy**. Your app will be live at `https://your-app.vercel.app`.

> **Note:** The `vercel.json` file handles SPA routing so that refreshing `/dashboard` or `/questions` doesn't return a 404.

---

## Environment Variables Reference

### Backend (Railway)

| Variable | Required | Description |
|---|---|---|
| `GROK_API_KEY` | ✅ Yes | Your Groq API key from console.groq.com |
| `PORT` | Auto | Set automatically by Railway |

### Frontend (Vercel)

| Variable | Required | Description |
|---|---|---|
| `VITE_API_URL` | ✅ Yes (production) | Full URL of your Railway backend. Leave empty for local dev. |

---

## How it Works

1. **Goal Input** → User types their goal
2. **Questions** → AI asks 4–7 relevant questions (conversational chat UI)
3. **Plan Generation** → AI creates a detailed, personalized plan
4. **Dashboard** → Live progress tracking with:
   - Stat cards (time left, progress %, tasks done)
   - Planned vs Actual chart (canvas)
   - Task breakdown with checkboxes
   - AI suggestions that update as you complete tasks
   - Detailed task guide with tips
   - Copy & PDF download of the full plan
