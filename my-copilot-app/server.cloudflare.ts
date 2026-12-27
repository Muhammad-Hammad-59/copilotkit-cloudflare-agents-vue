// ADDED: the Vue quickstart only registers BuiltInAgent (server.ts); this runtime connects the Cloudflare Worker.
// It is the Vue quickstart's server.ts (createCopilotNodeListener) with the Cloudflare Agents quickstart's
// `HttpAgent` in place of BuiltInAgent, one CopilotRuntime per path prefix (port 8690, doc: 8200).
import { createServer } from "node:http";
import { HttpAgent } from "@ag-ui/client";
import { CopilotKitIntelligence, CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";

try {
  process.loadEnvFile(".env.intelligence"); // ADDED: local key file (gitignored); CI passes the env var
} catch {}

const WORKER = process.env.WORKER_URL ?? "http://localhost:8691"; // CHANGED: doc port 8000 -> 8691
// backend/src/index.ts, the Cloudflare quickstart's agent
const assistant = () => new HttpAgent({ url: `${WORKER}/agents/assistant` });
// backend/src/agent/agents.ts, the agents the guide pages quote
const showcase = () => new HttpAgent({ url: `${WORKER}/agents/showcase` });
const interrupt = () => new HttpAgent({ url: `${WORKER}/agents/interrupt` });

const runtimes: Record<string, CopilotRuntime> = {
  // CHANGED: agent ids: the quickstart registers "assistant"; the pages use "default", "my-agent"
  "": new CopilotRuntime({
    agents: { assistant: assistant(), default: assistant(), "my-agent": assistant() },
  }),
  "/tool-rendering": new CopilotRuntime({ agents: { default: showcase() } }),
  "/state-rendering": new CopilotRuntime({ agents: { default: showcase(), researcher: showcase() } }),
  "/shared-state": new CopilotRuntime({ agents: { default: showcase(), workspace: showcase() } }),
  "/shared-state-streaming": new CopilotRuntime({ agents: { default: showcase(), writer: showcase() } }),
  "/subagents": new CopilotRuntime({ agents: { default: showcase() } }),
  "/agent-config": new CopilotRuntime({
    agents: { default: showcase(), "agent-config-demo": showcase() },
  }),
  "/interrupt": new CopilotRuntime({
    agents: { "gen-ui-interrupt": interrupt(), "interrupt-headless": interrupt() },
  }),
  // --- MCP Apps doc, server.ts: the mcpApps block ---
  "/mcp-apps": new CopilotRuntime({
    agents: { default: assistant() }, // CHANGED: doc `default: agent`, never defined on the page
    mcpApps: {
      servers: [
        {
          type: "http",
          url: process.env.MCP_URL ?? "https://mcp.excalidraw.com/mcp", // CHANGED: doc placeholder https://mcp.example.com/mcp
          serverId: "support-tools",
        },
      ],
    },
  }),
};

const agent = assistant(); // ADDED: the Headless Threads server.ts uses an undefined `agent`

async function verifyAppSession(_request: Request) {
  return { user: { id: "cfa-vue-qa-user", name: "CFA Vue QA" } }; // ADDED: never defined on the page
}

// ADDED: only with a key, so a missing key does not crash the runtime for the other pages
if (process.env.CPK_INTELLIGENCE_API_KEY) {
  // --- Headless Threads doc, step 1 server.ts ---
  const runtime = new CopilotRuntime({
    agents: {
      default: agent,
      support: agent, // ADDED: Threads Drawer's agent-id, never registered on its page
      "my-agent": agent, // ADDED: Headless Threads' agent-id; server.ts registers only `default`
    },
    intelligence: new CopilotKitIntelligence({
      apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
    }),
    identifyUser: async (request) => {
      const session = await verifyAppSession(request);
      if (!session?.user) throw new Error("Unauthorized");
      return { id: session.user.id, name: session.user.name };
    },
    // Each new thread is named from its first user message.
    // For a short title from a model, pass { model: "openai/gpt-5-mini" }.
    // Set to false to disable:
    // generateThreadNames: false,
    // lockTtlSeconds: 20,
    // lockHeartbeatIntervalSeconds: 15,
    // lockKeyPrefix: "my-app",
  });
  // --- end doc ---
  runtimes["/threads"] = runtime;
} else {
  console.warn("CPK_INTELLIGENCE_API_KEY not set: /threads runtime not mounted");
}

const listeners = Object.entries(runtimes)
  .sort((a, b) => b[0].length - a[0].length)
  .map(([prefix, runtime]) => ({
    prefix,
    listener: createCopilotNodeListener({
      runtime,
      basePath: `${prefix}/api/copilotkit`,
      cors: true,
    }),
  }));

const port = Number(process.env.PORT ?? 8690);

createServer((req, res) => {
  const hit = listeners.find((l) => (req.url ?? "").startsWith(`${l.prefix}/api/copilotkit`));
  if (!hit) {
    res.statusCode = 404;
    res.end("not found");
    return;
  }
  return hit.listener(req, res);
}).listen(port, () => {
  console.log(`Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
});
