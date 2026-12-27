#!/usr/bin/env bash
# HARNESS: starts Cloudflare Agents + Vue on its harness ports (QA-RULES §4: never 3000/8000).
#   8691 the Cloudflare Worker (backend/, `wrangler dev`; doc: 8000): agents Assistant (quickstart), Showcase, Interrupt
#   8690 runtime (my-copilot-app/server.cloudflare.ts; doc: 8200), one CopilotRuntime per path prefix
#   8695 the Vue quickstart's own server.ts (BuiltInAgent; doc: 8200), used by the quickstart route only
#   5250 Vite (doc: 5173)
# Keys: backend/.dev.vars (OPENAI_API_KEY), my-copilot-app/.env.intelligence (CPK_INTELLIGENCE_API_KEY, threads pages). Names in .env.example.
cd "$(dirname "$0")"
mkdir -p logs
export WRANGLER_SEND_METRICS=false
(cd backend && npx wrangler dev --port 8691 --inspector-port 8692 --show-interactive-dev-session=false > ../logs/worker-8691.log 2>&1) &
cd my-copilot-app
(PORT=8690 npx tsx server.cloudflare.ts > ../logs/runtime-8690.log 2>&1) &
# the Vue quickstart's server.ts verbatim, port 8200 -> 8695 through its PORT override
(PORT=8695 npx tsx --env-file=../backend/.dev.vars server.ts > ../logs/runtime-8695.log 2>&1) &
(npm run dev > ../logs/vite-5250.log 2>&1) &
wait
