<script setup lang="ts">
defineProps({
  points: { type: Number, required: true },
  cps:      { type: Number, required: true }
})
</script>

<template>
  <div class="score-display">
    <span>Points: {{ points }}</span>
    <span>CPS: {{ cps }}</span>
  </div>
</template>