<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
// ADDED: the Sub-Agents page shows no frontend code at all ("Rendering a live delegation log" is empty); provider + chat from the quickstart.
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit) -> runtime 8690/subagents, `Showcase` agent (tools.ts research/writing/critique agents) -->
  <CopilotKitProvider runtime-url="http://localhost:8690/subagents/api/copilotkit">
    <CopilotChat />
  </CopilotKitProvider>
</template>
