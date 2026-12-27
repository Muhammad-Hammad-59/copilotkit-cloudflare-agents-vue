<script setup lang="ts">
// ADDED: the doc's provider snippet is template-only; imports added so it compiles.
import { CopilotChatConfigurationProvider, CopilotKitProvider } from "@copilotkit/vue/v2";
import HeadlessChat from "../components/chat/HeadlessChat.vue";
</script>

<template>
<!-- CHANGED: runtime-url (doc: /api/copilotkit) -> runtime 8690, which registers "my-agent" -->
<CopilotKitProvider runtime-url="http://localhost:8690/api/copilotkit">
  <CopilotChatConfigurationProvider agent-id="my-agent">
    <HeadlessChat />
  </CopilotChatConfigurationProvider>
</CopilotKitProvider>
</template>
