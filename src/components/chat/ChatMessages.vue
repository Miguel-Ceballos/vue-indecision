<script setup lang="ts">
import ChatBubble from '@/components/chat/ChatBubble.vue';
import type { ChatMessage } from '@/interfaces/chat-message.interface.ts'
import { ref, watch } from 'vue'

interface Props {
  messages: ChatMessage[];
}

const props = defineProps<Props>();
const { messages } = props;

const chatRef = ref<HTMLDivElement|null>(null);

watch(messages, () => {
  chatRef.value?.scrollTo({
    top: chatRef.value.scrollHeight,
    behavior: 'smooth',
  });
}, {
  flush: 'post',
});
</script>

<template>
  <div ref="chatRef" class="flex-1 w-[30rem] overflow-y-auto p-4">
    <div class="flex flex-col space-y-2">
      <!-- Messages go here -->
      <ChatBubble
        v-for="message in messages"
        :key="message.id"
        v-bind="message"
      />
      <!--
      :its-mine="message.itsMine"
      :message="message.message"
      :image="message.image"
      -->

      <ChatBubble :its-mine="false" message="Hola Mundo!" image="https://yesno.wtf/assets/yes/8-2f93962e2ab24427df8589131da01a4d.gif"/>

    </div>
  </div>
</template>

<style scoped></style>
