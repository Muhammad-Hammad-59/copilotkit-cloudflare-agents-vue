<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import SharedWorkspace from "../components/interact/shared-state/SharedWorkspace.vue"; // CHANGED: path (doc: ./components/SharedWorkspace.vue)
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit) -> runtime 8690/shared-state, `Showcase` agent (tools.ts set_notes) -->
  <CopilotKitProvider runtime-url="http://localhost:8690/shared-state/api/copilotkit">
    <SharedWorkspace />
    <CopilotChat agent-id="workspace" />
  </CopilotKitProvider>
</template>
