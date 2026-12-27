<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import WorkspaceContext from "../components/interact/readonly/WorkspaceContext.vue"; // CHANGED: path (doc: ./components/WorkspaceContext.vue)
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit) -> runtime 8690, quickstart agent (`Assistant`); the page shows no backend -->
  <CopilotKitProvider runtime-url="http://localhost:8690/api/copilotkit">
    <WorkspaceContext />
    <CopilotChat />
  </CopilotKitProvider>
</template>
