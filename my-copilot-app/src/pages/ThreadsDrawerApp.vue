<script setup lang="ts">
import {
  CopilotChat,
  CopilotChatConfigurationProvider,
  CopilotKitProvider,
  CopilotThreadsDrawer,
} from "@copilotkit/vue/v2";
import NewConversationButton from "../components/chat/NewConversationButton.vue";
import "@copilotkit/vue/styles.css";
</script>

<template>
  <!-- CHANGED: runtime-url (doc: /api/copilotkit) -> runtime 8690/threads, the Headless Threads page's Intelligence runtime -->
  <CopilotKitProvider
    runtime-url="http://localhost:8690/threads/api/copilotkit"
    public-license-key="ck_pub_..."
  >
    <CopilotChatConfigurationProvider agent-id="support">
      <div style="display: flex; height: 100dvh">
        <CopilotThreadsDrawer />
        <main style="flex: 1; display: flex; flex-direction: column">
          <header><NewConversationButton /></header>
          <CopilotChat />
        </main>
      </div>
    </CopilotChatConfigurationProvider>
  </CopilotKitProvider>
</template>
