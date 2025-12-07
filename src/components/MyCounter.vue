<script setup lang="ts">
import { useCounter } from '@/composables/useCounter.ts'

const { counter, squareCounter } = useCounter(25)
</script>

<template>
  <section>
    <h3>Counter: {{ counter }}</h3>
    <h3>Square: {{ squareCounter }}</h3>

    <div class="flex gap-2">
      <button @click="counter++" class="px-4 py-2 bg-indigo-600 rounded cursor-pointer">+1</button>
      <button @click="counter--" class="px-4 py-2 bg-pink-600 rounded">-1</button>
    </div>
  </section>
</template>

<style scoped></style>
