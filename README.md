# Iris — CA Personal CPA Advisory MVP

A lean web chat (Next.js) + API (FastAPI) that powers **Iris**, an AI California-focused tax advisor for **general guidance only** (no personal data, no filing). Branding is env-driven.

## Quick Start

### Backend (FastAPI)
```bash
cd apps/api
pip install -r requirements.txt
uvicorn main:app --reload --port 8080
# http://localhost:8080/health
```

### Frontend (Next.js)
```bash
cd apps/web
cp .env.local.example .env.local
npm i
npm run dev
# http://localhost:3000/ask
```

## Deploy
- **API → Cloud Run** (see `infra/cloudrun.yaml` as a reference)
- **Web → Vercel** (set env `NEXT_PUBLIC_API_BASE` to Cloud Run URL)

## Notes
- `/chat` is stubbed; swap in Vertex Gemini when ready.
- This MVP provides **general** guidance only and should always display a disclaimer.
