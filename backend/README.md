# backend: the Cloudflare Worker

One Worker (`wrangler dev` on 8691, workerd with a local Durable Object store, no Cloudflare account). Each agent class is a Durable Object, served at `/agents/<binding>`.

- `src/index.ts`, `wrangler.jsonc`, `tsconfig.json`: the [Cloudflare Agents quickstart](https://docs.copilotkit.ai/cloudflare-agents/quickstart), verbatim apart from the `ADDED:` / `CHANGED:` lines. Agent `Assistant`.
- `src/agent/`: the files the guide pages quote (`agents.ts`, `tools.ts`, `scheduling.ts`, `prompts.ts`) and the ones they import, verbatim from CopilotKit `showcase/integrations/cloudflare-agents/src/agent` at 922acb9. Agents `Showcase` and `Interrupt` are bound.
- `shared-tools/`: what `tools.ts` imports, verbatim from `showcase/shared/typescript/tools` at the same commit.

Key: `.dev.vars` (`OPENAI_API_KEY`), gitignored.
