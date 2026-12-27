<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import StreamingDocument from "../components/interact/streaming/StreamingDocument.vue"; // CHANGED: path (doc: ./components/StreamingDocument.vue)
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit) -> runtime 8690/shared-state-streaming, `Showcase` agent (tools.ts write_document) -->
  <CopilotKitProvider runtime-url="http://localhost:8690/shared-state-streaming/api/copilotkit">
    <StreamingDocument />
    <CopilotChat agent-id="writer" />
  </CopilotKitProvider>
</template>
