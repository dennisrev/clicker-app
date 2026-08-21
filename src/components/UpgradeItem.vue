<script setup lang="ts">
import { computed } from 'vue'
import type { Upgrade } from '../types/game'

const props = defineProps<{
  upgrade: Upgrade
  points?: number
}>()
const emit = defineEmits(['buy'])

const upgrade = props.upgrade
const points = props.points

const cost = computed(() =>
  Math.floor(upgrade.baseCost * 1.15 ** upgrade.count)
)

const canAfford = computed(() => {
  if (!points) return true
  return points >= cost.value
})

const emitBuy = () => emit('buy', upgrade.id)
</script>

<template>
  <div class="upgrade-item" :class="{ 'disabled': !canAfford }">
    <div class="info">
      <h3>{{ upgrade.name }}</h3>
      <p>Level {{ upgrade.count }} | +{{ upgrade.cps }} CPS</p>
    </div>
    <div class="cost">
      <span>Cost: {{ cost }} pts</span>
      <button @click="emitBuy" :disabled="!canAfford">Buy</button>
    </div>
  </div>
</template>