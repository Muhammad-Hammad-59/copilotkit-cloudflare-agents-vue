<script setup lang="ts">
// ADDED: no Vue provider on the page (only React <CopilotKit runtimeUrl="/api/copilotkit-agent-config">).
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import "@copilotkit/vue/styles.css";
import AgentConfigChat from "../components/chat/AgentConfigChat.vue";
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit) -> runtime 8690/agent-config, `Showcase` agent -->
  <CopilotKitProvider runtime-url="http://localhost:8690/agent-config/api/copilotkit">
    <AgentConfigChat />
  </CopilotKitProvider>
</template>
