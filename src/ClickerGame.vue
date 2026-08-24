<script setup lang="ts">
import { onUnmounted } from 'vue'
import { useGameState } from './composables/useGameState'
import GameButton from './components/GameButton.vue'
import ScoreDisplay from './components/ScoreDisplay.vue'
import UpgradeShop from './components/UpgradeShop.vue'

// Install useGameState — state, CPS interval, LocalStorage persist
const {
  points, cps, upgrades, increment, buyUpgrade,
} = useGameState()

// Component cleanup — useGameState clears its own interval/timeout on unmount
onUnmounted(() => {
  // No additional cleanup needed; composable handles it all
})
</script>

<template>
  <div class="clicker-game">
    <GameButton @click="increment" />
    <ScoreDisplay :points="points" :cps="cps" />
    <UpgradeShop :upgrades="upgrades" :points="points" @buy="buyUpgrade" />
  </div>
</template>

<style scoped>
.clicker-game {
  max-width: 400px;
  margin: 2rem auto;
  font-family: system-ui, sans-serif;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  padding: 2rem;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.clicker-game:hover {
  border-color: #a0aec0;
}
.clicker-game .score-display {
  font-size: 1.5rem;
  margin: 1rem 0;
  color: #2d3748;
}
.clicker-game .upgrade-shop {
  margin-top: 2rem;
}
.clicker-game .upgrade-shop button {
  min-width: 80px;
  background: #48bb78;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 6px 12px;
  font-size: 0.875rem;
  cursor: pointer;
  transition: background 0.2s;
}
.clicker-game .upgrade-shop button:hover {
  background: #38a169;
}
.clicker-game .upgrade-shop button:disabled {
  background: #cbd5e0;
  cursor: not-allowed;
}
</style>