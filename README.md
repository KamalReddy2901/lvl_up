# Lvl-up

Lvl-up is a hackathon-ready AI Skill Gap Analyzer built as a separate app from CareerCase.

## Stack
- React + TypeScript + Vite
- Recharts for readiness matrix
- Cloudflare Worker as secure Groq proxy
- Local-first history (no login in V1)

## Local setup
1. Install dependencies:
  npm install
2. Copy env template:
  cp .env.example .env
3. Add your worker URL:
  VITE_AI_PROXY_URL=https://<your-worker>.workers.dev
4. Run frontend:
  npm run dev

## Worker setup
1. Enter worker folder:
  cd worker
2. Install deps:
  npm install
3. Set secret:
  npx wrangler secret put GROQ_API_KEYS
4. Set allowed origins in wrangler.toml CORS_ORIGINS.
5. Run locally:
  npm run dev
6. Deploy:
  npm run deploy

## Cloudflare deployment
### Frontend (Pages)
- Framework preset: Vite
- Build command: npm run build
- Output directory: dist
- Env var: VITE_AI_PROXY_URL=<worker-url>

### Worker
- Deploy from worker directory using wrangler.
- Ensure GROQ_API_KEYS secret exists.
- Add Pages domain to CORS_ORIGINS.

## Notes
- If worker is unavailable, frontend falls back to deterministic local analysis.
- History is stored in localStorage only.
