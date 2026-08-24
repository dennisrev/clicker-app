<script setup lang="ts">
import UpgradeItem from './UpgradeItem.vue'
import type { Upgrade } from '../types/game'

defineProps<{
  upgrades: Upgrade[]
  points?: number
}>()
const emit = defineEmits(['buy'])
const emitBuy = (id: string) => emit('buy', id)
</script>

<template>
  <div class="upgrade-shop">
    <h2>Upgrades</h2>
    <UpgradeItem
      v-for="upgrade in upgrades"
      :key="upgrade.id"
      :upgrade="upgrade"
      :points="points"
      @buy="emitBuy(upgrade.id)"
    />
  </div>
</template>