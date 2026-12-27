# Shared State

> Create a two-way connection between your UI and agent state.

## What is shared state? [#what-is-shared-state]

Shared state connects your UI with the agent's run. With shared state you can:

- Display the agent's current progress and intermediate results
- Update the agent's state through UI interactions
- React to state changes in real-time across your application

<ImageZoom
  src="https://cdn.copilotkit.ai/docs/copilotkit/images/coagents/SharedStateCoAgents.gif"
  alt="Shared State Demo"
  width={1000}
  height={1000}
  className="rounded-lg shadow-lg border mt-0"
/>

## When should I use this? [#when-should-i-use-this]

Use shared state when you want the agent and the user to collaborate through the same application state. The agent's outputs are reflected in the UI, and user updates in the UI are reflected in the agent's execution.

<OpsPlatformCTA
  variant="inline"
  title="Building stateful agents?"
  body="Persistent threads ship with CopilotKit Intelligence on the free Developer tier."
  surface="docs_shared_state"
/>

## Reading agent state [#reading-agent-state]

<Steps>
  <Step>
    ### The agent's state is the thread's state

    Each thread is one Durable Object, and the agent's `state` is that
    thread's AG-UI shared state. Edits the page makes with `agent.setState`
    arrive with the next run and are saved into the Durable Object, so a page
    that comes back to the thread gets the state back. Declare its starting
    value as the agent's `initialState`.

  </Step>
  <Step>
    ### The model reads it from its instructions

    `run.streamTextOptions()` adds the shared state to the instructions as
    JSON on every run, under
    `Shared state (the application shows it to the user and can change it):`,
    so the model always sees the current value, including the user's latest
    edits. Say in your instructions what each key means. Pass `state: false`
    to `run.streamTextOptions()` to leave the state out.

  </Step>
  <Step>
    ### Write state from a server tool

    A server tool writes the state with the agent's `this.setState()`. Every
    call during a run streams a `STATE_SNAPSHOT` to the page at once, so any
    component subscribed with `useAgent` re-renders while the agent is still
    running, and the Durable Object keeps the new value. The showcase hands its
    tools a small accessor over `this.state` and `this.setState()` and merges
    each write into the current state:

~~~~typescript title="tools.ts"
/** The shared state the shared agent's tools read and write. */
export type ShowcaseState = Record<string, unknown>;

/** How a tool reaches the thread's state (the agent's `state` / `setState`). */
export interface StateAccess {
  get(): ShowcaseState;
  set(state: ShowcaseState): void;
}

/** Writes `patch` over the current state. */
function update(state: StateAccess, patch: ShowcaseState): void {
  state.set({ ...state.get(), ...patch });
}
~~~~

~~~~typescript title="tools.ts"
    set_notes: tool({
      description:
        "Replace the notes array in shared state with the full updated list. Use whenever the user asks you to remember something. ALWAYS pass the FULL notes list (existing + new), not a diff. Keep each note short (< 120 chars).",
      inputSchema: z.object({
        notes: z
          .array(z.string())
          .describe("The complete updated list of short note strings."),
      }),
      execute: async ({ notes }) => {
        update(state, { notes });
        return `Notes updated. Tracking ${notes.length} note(s).`;
      },
    }),
~~~~

  </Step>
</Steps>

<Callout type="info" title="An empty state from the page means none">
  A page that sends `{}` has no state of its own yet: it is what every new
  client sends, so the thread's state comes back instead of being wiped. To
  clear the state from the page, send its empty shape, such as
  `{ notes: [] }`. The agent can always replace it with `this.setState()`.
</Callout>

Subscribe a component to the agent's state with `useAgent`. Any time the agent mutates its state, for example via a tool call, the composable updates its reactive `agent` ref and your UI re-renders with the new values.

```vue title="src/components/SharedWorkspace.vue"
<script setup lang="ts">
import { computed } from "vue";
import { useAgent, UseAgentUpdate } from "@copilotkit/vue/v2";

type WorkspaceState = {
  notes?: string[];
  preferences?: { tone?: string };
};

const { agent } = useAgent({
  agentId: "workspace",
  updates: [UseAgentUpdate.OnStateChanged],
});
const state = computed(
  () => (agent.value?.state ?? {}) as WorkspaceState,
);
</script>

<template>
  <ul>
    <li v-for="note in state.notes ?? []" :key="note">{{ note }}</li>
  </ul>
</template>
```

The returned `agent.value.state` is a plain object. Read it like any other reactive application data and render the parts you care about: agent-written notes, structured outputs, progress indicators, or anything else the agent has put there.

## Writing agent state [#writing-agent-state]

The same agent object exposes `setState`. Calling it from a UI event handler pushes the new value into shared state, and the agent reads it back on its next turn. The UI's writes visibly steer the model.

```vue title="src/components/SharedWorkspace.vue"
<script setup lang="ts">
function setTone(tone: string) {
  const current = agent.value;
  if (!current) return;

  const previous = (current.state ?? {}) as WorkspaceState;
  current.setState({
    ...previous,
    preferences: { ...previous.preferences, tone },
  });
}
</script>

<template>
  <button @click="setTone('concise')">Prefer concise answers</button>
</template>
```

The UI can also send the agent new inputs, such as preferences, selections, or partial work, without the chat.

## Rendering shared state in the UI [#rendering-shared-state-in-the-ui]

Because `agent.state` is plain data exposed through a Vue ref, the UI layer is ordinary Vue. The example above wires the agent's outputs into a list and feeds user edits back through `setState`.

Nothing about this is chat-specific: `useAgent` works in any component under `CopilotKitProvider`, so you can render shared state in your main view or canvas, not just inside the chat panel. See **[Render agent state in your app](/vue/shared-state/rendering-in-app)** for the full main-view pattern.

```vue title="src/App.vue"
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import SharedWorkspace from "./components/SharedWorkspace.vue";
</script>

<template>
  <CopilotKitProvider runtime-url="/api/copilotkit">
    <SharedWorkspace />
    <CopilotChat agent-id="workspace" />
  </CopilotKitProvider>
</template>
```

## Streaming partial state updates [#streaming-partial-state-updates]

By default, shared state only updates *between* backend checkpoints, so a long-running tool call appears as one big burst at the end. State streaming copies a tool argument into a state key while the model writes it, so the UI can watch the answer assemble token-by-token. The sample below is the LangChain (Python) version.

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

See **[State streaming](/vue/shared-state/streaming)** for the full walkthrough, including the corresponding `useAgent` subscription on the frontend.

## Read-only context [#read-only-context]

When a value is **UI-owned** and the agent should read it but never write it back, such as current user, selected record, or scroll position, reach for `useAgentContext` instead of full shared state. It publishes values as a one-way UI-to-agent channel that auto-unregisters on unmount.

`useAgentContext` is a separate read-only capability; it does not replace the bidirectional `agent.state` / `agent.setState(...)` contract above.

See **[Agent read-only context](/vue/shared-state/agent-readonly)** for the full pattern.

<IntegrationGrid path="shared-state" exclude={["agno", "agent-spec", "spring-ai", "langroid"]} />
