<script lang="ts">
import { defineComponent } from 'vue'
import { useCounter } from '@/composables/useCounter.ts'

export default defineComponent({
  props: {
  },
  setup() {
    const { counter, squareCounter } = useCounter(20)

    return {
      counter,
      squareCounter,
    }
  },
})
</script>

<template>
  <section>
    <h3>Counter: {{ counter }}</h3>
    <h3>Square: {{ squareCounter }}</h3>

    <div>
      <button @click="counter++">+1</button>
      <button @click="counter--">-1</button>
    </div>
  </section>
</template>

<style scoped></style>
