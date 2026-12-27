<script setup lang="ts">
// Vue quickstart src/App.vue, verbatim (runtime: server.ts, BuiltInAgent).
import { CopilotKitProvider, CopilotChat } from "@copilotkit/vue/v2";
</script>

<template>
  <!-- CHANGED: runtime port 8200 -> 8695 (server.ts through its PORT override) -->
  <CopilotKitProvider
    runtime-url="http://localhost:8695/api/copilotkit"
  >
    <div style="height: 100vh">
      <CopilotChat />
    </div>
  </CopilotKitProvider>
</template>
