<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import AgentExperience from "./components/AgentExperience.vue";
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit) -> runtime 8690/tool-rendering, `Showcase` agent (tools.ts get_weather) -->
  <CopilotKitProvider runtime-url="http://localhost:8690/tool-rendering/api/copilotkit"><AgentExperience /></CopilotKitProvider>
</template>
