# Findings: CopilotKit docs, Cloudflare Agents + Vue

Open doc defects for https://docs.copilotkit.ai/vue/cloudflare-agents (Vue 3 + Vite frontend, Cloudflare Agents SDK Worker), found by building each page verbatim in this harness.
Stack: @copilotkit/vue 1.93.2, @copilotkit/runtime 1.93.2, @ag-ui/client 1.0.5, vue 3.5.48, vite 8.4.6; agents 0.38.1, @ag-ui/cloudflare-agents 0.2.2, ai 7.1.21, @ai-sdk/openai 4.0.145, wrangler 4.177.0; Node 26.13.1, npm 11.20.0; Microsoft Windows 10 Home. Docs: https://docs.copilotkit.ai/vue/cloudflare-agents (snapshot 2026-12-27).

## Dev blockers

### [Quickstart](https://docs.copilotkit.ai/vue/cloudflare-agents/quickstart)
**#1 The Vue quickstart never connects a Cloudflare agent.**
- **Doc:** the page is the generic Vue quickstart: `server.ts` registers `default: new BuiltInAgent({ model: "openai:gpt-6-luna", ... })`. Its callout says "Already have an agent? Do not use BuiltInAgent ... use your framework's quickstart for the runtime wiring so it registers your agent instead" (no link), but this page is the sidebar's Quickstart for Cloudflare Agents in the Vue docs. No Worker, no `withAGUI`, no `HttpAgent` anywhere on the page.
- **Result:** following the page gives a Vue chat on CopilotKit's own BuiltInAgent, never on a Cloudflare agent. **Confirmed by harness:** every other page runs on `my-copilot-app/server.cloudflare.ts` (`HttpAgent` to the Worker of the React quickstart, `/cloudflare-agents/quickstart`), which the reader would have to work out alone.

## Minor notes

From reading the pages; no probes were run.

- **#2** State Rendering: the panel reads `status`, `draft`, `completed`, `total`; the page's backend sample (`write_document`) only writes `document`.
- **#3** Render agent state in your app: no agent on this page or on Shared State writes the canvas's `items`.
- **#4** useInterrupt: the Vue sample answers with `resolve({ chosen_label, chosen_time })` and `resolve({ cancelled: true })`, with no `approved`; the page's own backend section says any answer without `approved` is refused with `RUN_ERROR` (`INVALID_RESUME`). It also reads the topic from `event.value`, while the section says it arrives in the interrupt's `metadata.tool_input`.
- **#5** Headless Interrupts: `HeadlessInterruptPanel.vue` answers with `resolve({ choice: 'approve' })`, also without `approved`; no agent that pauses on "Prepare the governed action." is shown.
- **#6** Sub-agents: no Vue code for the delegation log ("Rendering a live delegation log" is prose only). The text mentions "the LangGraph excerpt above", which is not on the page.
- **#7** Agent Config: no Vue code for the config panel; the harness adds one with `useAgentContext`.
- **#8** Tool Rendering: `WeatherToolCard` reads `parameters.city`, the tool's argument is `location`.
- **#9** Prebuilt Components / Threads Drawer: `agent-id` "my-agent" / "support" that nothing registers.
- **#10** Headless Threads: `server.ts` uses `agent` and `verifyAppSession` without defining them.
- **#11** MCP Apps: `agents: { default: agent }` uses an undefined `agent`; the server URL is the `mcp.example.com` placeholder.
- **#12** Shared State / State Streaming: the TypeScript sample is introduced as "The sample below is the LangChain (Python) version."
- **#13** Governed Actions: no agent shown; `handleApproval` calls `executeSideEffect`, never defined.
- **#14** WebMCP: `searchOrders()` is never defined; stubbed in the harness.
- **#15** Slots: two different snippets are both titled `SupportChat.vue`.
- **#16** All pages: `runtime-url="/api/copilotkit"` 404s on Vite (no proxy shown).

## Build-only

- **#17** `vue-tsc`: `GovernedActionTool.vue` (`z.record(z.unknown())` needs two arguments; `render` type), `MeetingApproval.vue` and Tool Rendering's `AgentExperience.vue` (`render: <SFC>` is not assignable).
