<script setup lang="ts">
const emit = defineEmits(['click'])
const emitClick = () => emit('click')
</script>

<template>
  <button type="button" class="counter" @click="emitClick">
    Click me
  </button>
</template>