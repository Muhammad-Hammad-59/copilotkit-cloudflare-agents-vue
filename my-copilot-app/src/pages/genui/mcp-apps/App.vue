<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit) -> runtime 8690/mcp-apps, the page's mcpApps runtime -->
  <CopilotKitProvider runtime-url="http://localhost:8690/mcp-apps/api/copilotkit">
    <main style="height: 100dvh"><CopilotChat /></main>
  </CopilotKitProvider>
</template>
