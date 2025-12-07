import { ref } from 'vue'
import type { ChatMessage } from '@/interfaces/chat-message.interface.ts'

export const useChat = () => {

  const messages = ref<ChatMessage[]>([
    {
      id: new Date().getTime(),
      message: 'Hello world!',
      itsMine: true,
    },
  ]);

  const onMessage = (text: string) => {
    messages.value.push({
      id: new Date().getTime(),
      message: text,
      itsMine: true,
    });
  }

  return {
    // Properties
    messages,
    // Methods
    onMessage,
  }
}
