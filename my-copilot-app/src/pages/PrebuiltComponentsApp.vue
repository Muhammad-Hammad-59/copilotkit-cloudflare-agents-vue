<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import "@copilotkit/vue/styles.css";
// ADDED: child component for the page's useConfigureSuggestions snippet (Starter suggestions)
import StarterSuggestions from "../components/chat/StarterSuggestions.vue";
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit) -> runtime 8690, which registers "my-agent" (never registered on the page) -->
  <CopilotKitProvider runtime-url="http://localhost:8690/api/copilotkit">
    <StarterSuggestions />
    <CopilotChat agent-id="my-agent" />
  </CopilotKitProvider>
</template>
