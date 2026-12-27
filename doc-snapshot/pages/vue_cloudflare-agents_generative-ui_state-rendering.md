# State Rendering

> Render your agent's state with custom UI components in real-time.

## What is this? [#what-is-this]

State rendering lets you build UI that reflects your agent's state in real-time. As your agent progresses through nodes and emits state updates, your frontend renders those changes, showing progress, drafts, or intermediate results.

## When should I use this? [#when-should-i-use-this]

Use state rendering when you want to:

- Show real-time progress (e.g. "Researching... 2/5 complete")
- Display drafts that update as the agent works
- Build dashboards that reflect agent state
- Render structured output outside of the chat

## How it works in code [#how-it-works-in-code]

On the frontend, subscribe to the agent's state. Each time the backend forwards a fresh value, your component re-renders with the latest partial output. `useAgent` returns an `agent` ref; read `agent.value?.state` in script or let templates unwrap the ref. Keep the provider in an ancestor SFC.

```vue title="src/components/ResearchProgress.vue"
<script setup lang="ts">
import { computed } from "vue";
import { useAgent, UseAgentUpdate } from "@copilotkit/vue/v2";

type ResearchState = { status?: string; draft?: string; completed?: number; total?: number };

const { agent } = useAgent({
  agentId: "researcher",
  updates: [UseAgentUpdate.OnStateChanged, UseAgentUpdate.OnRunStatusChanged],
});

const state = computed(() => (agent.value?.state ?? {}) as ResearchState);
</script>

<template>
  <section aria-live="polite">
    <p>{{ state.status ?? "Idle" }}</p>
    <progress :value="state.completed ?? 0" :max="state.total ?? 1" />
    <article v-if="state.draft">{{ state.draft }}</article>
  </section>
</template>
```

```vue title="src/App.vue"
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import ResearchProgress from "./components/ResearchProgress.vue";
</script>

<template>
  <CopilotKitProvider runtime-url="/api/copilotkit">
    <ResearchProgress />
    <CopilotChat agent-id="researcher" />
  </CopilotKitProvider>
</template>
```

On the backend, a state-streaming mapping forwards a tool argument into a state key while the model writes it. Some frameworks provide that as middleware. Direct SDK adapters can emit `STATE_SNAPSHOT` events from their streaming loop. Either way, the UI can watch the answer assemble token-by-token rather than appearing in one burst between checkpoints.

The adapter streams a tool call's arguments as `TOOL_CALL_ARGS` events while
the model writes them, but it does not copy them into state. To fill the state
while the model is still writing, update it from the tool's own AI SDK input
callbacks:

- `onInputStart` runs when the call starts. Reset a buffer there.
- `onInputDelta` runs with each new chunk of the arguments' JSON. Append it to
  the buffer, parse the buffer with the AI SDK's `parsePartialJson` (the JSON
  is unfinished until the call ends), and write the field you want with
  `this.setState()`.
- `execute` runs once the arguments are complete. Write the final value if it
  differs.

Every `this.setState()` during a run streams a `STATE_SNAPSHOT` to the page at
once, so the page sees the document grow chunk by chunk, and the Durable
Object keeps the final value. The showcase's `write_document` tool does this
for its `document` argument.

```typescript title="src/agent/tools.ts"
  // write_document streams the document into state while the model is still
  // writing the call's arguments (shared-state-streaming).
  let documentArgs = "";

    write_document: tool({
      description:
        "Write a document for the user. Call this whenever the user asks you to write, draft, or revise any piece of text (a poem, email, essay, summary, etc.). Pass the FULL content as a single string in the `document` argument — the document lives in shared state and the UI renders it live; never paste it into a chat message.",
      inputSchema: z.object({
        document: z
          .string()
          .describe("The full document content as a single string."),
      }),
      onInputStart: () => {
        documentArgs = "";
      },
      // The document reaches the page as the model writes it, not only once
      // the call is complete.
      onInputDelta: async ({ inputTextDelta }) => {
        documentArgs += inputTextDelta;
        const { value } = await parsePartialJson(documentArgs);
        const document = (value as { document?: unknown } | undefined)
          ?.document;
        if (typeof document === "string" && document !== state.get().document) {
          update(state, { document });
        }
      },
      execute: async ({ document }) => {
        // Usually streamed in full already; write only what is still missing.
        if (state.get().document !== document) update(state, { document });
        return "Document written to shared state.";
      },
    }),
```

Ask the researcher agent to write a report. The status line and the progress bar change while the agent runs, and the draft text grows as the tokens arrive.

Treat agent state as untrusted external data. Validate it before using it for privileged actions, and avoid putting secrets in state that is streamed to the browser.

<IntegrationGrid
  path="generative-ui/state-rendering"
  exclude={["agno", "agent-spec"]}
/>
