<script setup lang="ts">
import type { Upgrade } from '../types/game'

defineProps<{
  upgrades: Upgrade[]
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
      @buy="emitBuy(upgrade.id)"
    />
  </div>
</template>