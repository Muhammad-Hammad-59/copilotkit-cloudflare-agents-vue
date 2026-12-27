<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import GovernedActionApproval from "../components/interact/governed/GovernedActionApproval.vue"; // CHANGED: path (doc: ./components/)
import GovernedActionTool from "../components/interact/governed/GovernedActionTool.vue"; // CHANGED: path (doc: ./components/)
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit) -> runtime 8690, quickstart agent (`Assistant`); the page shows no agent -->
  <CopilotKitProvider runtime-url="http://localhost:8690/api/copilotkit">
    <GovernedActionApproval />
    <GovernedActionTool />
    <CopilotChat />
  </CopilotKitProvider>
</template>
