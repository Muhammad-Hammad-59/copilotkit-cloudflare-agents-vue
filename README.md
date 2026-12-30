# copilotkit-cloudflare-agents-vue: CopilotKit docs QA (Cloudflare Agents, Vue)

QA harness for https://docs.copilotkit.ai/vue/cloudflare-agents. Every reachable doc page has a route in a real Vue 3 + Vite app with the doc's snippets pasted **verbatim**; every page that works as documented gets a clip of a reader following it. Defects are listed in [FINDINGS.md](FINDINGS.md). The only allowed edits are marked `CHANGED:`, `ADDED:` or `HARNESS`.

## Layout

```
backend/         the Cloudflare Worker (Agents SDK + @ag-ui/cloudflare-agents), `wrangler dev` on 8830, no Cloudflare account needed
my-copilot-app/  Vite app (5250), one root per doc page (src/App.vue routes by path, src/pages/<Page>App.vue);
                 runtime server.cloudflare.ts (8690, one CopilotRuntime per path prefix); the quickstart's own server.ts (8695)
autorecorder/    clip recorder (config/pages*.ts, actions/); films only ✅ pages
doc-snapshot/    docs snapshot used by the drift check
assignment.json  per-page status, findings and clip links
start-all.sh     starts every server on the harness ports (never 3000 / 8000)
```

## Run

1. `backend/.dev.vars`: `OPENAI_API_KEY=...`; for the threads pages `my-copilot-app/.env.intelligence`: `CPK_INTELLIGENCE_API_KEY=...` (see `.env.example`).
2. `npm ci` in `backend/`, `my-copilot-app/` and `autorecorder/`, then `bash start-all.sh`.
3. Open http://localhost:5250 (quickstart) or http://localhost:5250/<route>.
4. Film a working page: `cd autorecorder && npm run record -- --pages=<page-id>`.
