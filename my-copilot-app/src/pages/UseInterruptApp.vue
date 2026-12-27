<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import MeetingChat from "../components/interact/interrupt/MeetingChat.vue"; // CHANGED: path (doc: ./components/MeetingChat.vue)
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit) -> runtime 8690 /interrupt, the page's `Interrupt` agent -->
  <CopilotKitProvider runtime-url="http://localhost:8690/interrupt/api/copilotkit">
    <MeetingChat />
  </CopilotKitProvider>
</template>
