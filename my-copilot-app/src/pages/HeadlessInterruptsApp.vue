<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import HeadlessInterruptPanel from "../components/interact/interrupt/HeadlessInterruptPanel.vue"; // CHANGED: path (doc: ./components/HeadlessInterruptPanel.vue)
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit) -> runtime 8690 /interrupt, the HITL page's `Interrupt` agent -->
  <CopilotKitProvider runtime-url="http://localhost:8690/interrupt/api/copilotkit">
    <HeadlessInterruptPanel />
  </CopilotKitProvider>
</template>
