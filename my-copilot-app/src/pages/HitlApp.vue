<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
// ADDED: the HITL overview shows MeetingApproval.vue only ("Mount the registration component beneath CopilotKitProvider"); provider + chat from the quickstart.
import MeetingApproval from "../components/interact/hitl/MeetingApproval.vue";
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit) -> runtime 8690, quickstart agent (`Assistant`) -->
  <CopilotKitProvider runtime-url="http://localhost:8690/api/copilotkit">
    <MeetingApproval />
    <CopilotChat />
  </CopilotKitProvider>
</template>
