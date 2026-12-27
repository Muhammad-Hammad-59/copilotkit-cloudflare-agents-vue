<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import DashboardAgent from "./components/DashboardAgent.vue";
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit) -> runtime 8690, quickstart agent (`Assistant`) -->
  <CopilotKitProvider runtime-url="http://localhost:8690/api/copilotkit">
    <DashboardAgent />
  </CopilotKitProvider>
</template>
