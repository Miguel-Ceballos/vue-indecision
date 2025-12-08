import { ref } from 'vue'
import type { ChatMessage } from '@/interfaces/chat-message.interface.ts'
import type { YesNoResponse } from '@/interfaces/yes-no-response.ts'
import { sleep } from '@/helpers/sleep.ts'

export const useChat = () => {

  const messages = ref<ChatMessage[]>([
    {
      id: new Date().getTime(),
      message: 'Hello world!',
      itsMine: true,
    },
  ]);

  const getHerResponse = async () => {
    const resp = await fetch('https://yes-no-wtf.vercel.app/api/');
    return (await resp.json()) as YesNoResponse
  }

  const onMessage = async(text: string) => {
    if (text.length === 0) return;

    messages.value.push({
      id: new Date().getTime(),
      message: text,
      itsMine: true,
    });

    // Evaluar si termina con ?
    if (!text.endsWith('?')) return;

    await sleep(3);

    const {answer, image} = await getHerResponse();

    messages.value.push({
      id: new Date().getTime(),
      itsMine: false,
      message: answer ?? 'No se pudo responder',
      image: image,
    });
  }

  return {
    // Properties
    messages,
    // Methods
    onMessage,
  }
}
