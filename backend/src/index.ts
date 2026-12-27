import { Agent, routeAgentRequest } from "agents";
import {
  toThreadRequest,
  withAGUI,
  type AGUIRun,
} from "@ag-ui/cloudflare-agents";
import { createOpenAI } from "@ai-sdk/openai";
import { streamText } from "ai";

type State = Record<string, unknown>;

export class Assistant extends withAGUI(Agent<Env, State>) {
  onAGUIRun(run: AGUIRun<State>) {
    const openai = createOpenAI({ apiKey: this.env.OPENAI_API_KEY });
    return streamText({
      model: openai("gpt-6-luna"),
      ...run.streamTextOptions({
        instructions: "You are a helpful assistant embedded in a CopilotKit app.",
      }),
    });
  }
}

// ADDED: the agents the guide pages quote (src/agent/agents.ts), served by this same Worker
export { Interrupt, Showcase } from "./agent/agents";

export default {
  async fetch(request, env): Promise<Response> {
    // ADDED: health route for start-all.sh / CI
    if (new URL(request.url).pathname === "/health") return Response.json({ status: "ok" });
    return (
      (await routeAgentRequest(await toThreadRequest(request), env)) ??
      new Response("Not found", { status: 404 })
    );
  },
} satisfies ExportedHandler<Env>;
