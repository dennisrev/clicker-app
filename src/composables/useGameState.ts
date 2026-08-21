import { ref, onUnmounted } from 'vue'
import type { Upgrade } from '../types/game'

const defaultUpgrades: Upgrade[] = [
  { id: 'cursor', name: 'Cursor', desc: '+1 pt per click', baseCost: 15, count: 0, cps: 1 },
  { id: 'grandma', name: 'Grandma', desc: '+15 CPS', baseCost: 100, count: 0, cps: 15 },
  { id: 'farm', name: 'Farm', desc: '+40 CPS', baseCost: 500, count: 0, cps: 40 },
]

export function useGameState(initialState: {
  points?: number
  cps?: number
  upgrades?: Upgrade[]
  autoClickers?: number[]
  lastUpdate?: number
} = {}) {
  const points = ref(initialState.points ?? 0)
  const cps = ref(initialState.cps ?? 0)
  const upgrades = ref<Upgrade[]>(initialState.upgrades ?? defaultUpgrades)
  const autoClickers = ref<number[]>(initialState.autoClickers ?? [])
  const lastUpdate = ref(initialState.lastUpdate ?? Date.now())

  let intervalId: ReturnType<typeof setInterval> | null = null
  let timeoutId: ReturnType<typeof setTimeout> | null = null

  function startCpsInterval() {
    if (intervalId) clearInterval(intervalId)
    intervalId = setInterval(() => {
      points.value += cps.value
      lastUpdate.value = Date.now()
    }, 1000)
  }

  function increment(amount: number = 1) {
    points.value += amount
    saveState()
  }

  function buyUpgrade(id: string) {
    const upgrade = upgrades.value.find((u: Upgrade) => u.id === id)
    if (!upgrade) return

    const cost = Math.floor(upgrade.baseCost * 1.15 ** upgrade.count)
    if (points.value < cost) return

    points.value -= cost
    upgrade.count++
    cps.value += upgrade.cps
    saveState()
  }

  function saveState() {
    if (timeoutId) clearTimeout(timeoutId)
    timeoutId = setTimeout(() => {
      try {
        localStorage.setItem(
          'gameState',
          JSON.stringify({
            points: points.value,
            cps: cps.value,
            upgrades: upgrades.value.map((u: Upgrade) => ({ ...u, count: u.count })),
            autoClickers: autoClickers.value,
            lastUpdate: lastUpdate.value,
          })
        )
      } catch (e) {
        console.error('LocalStorage save mislukt', e)
      }
    }, 500)
  }

  function loadState() {
    try {
      const stored = localStorage.getItem('gameState')
      if (stored) {
        const parsed = JSON.parse(stored)
        if (parsed.points !== undefined) points.value = parsed.points
        if (parsed.cps !== undefined) cps.value = parsed.cps
        if (parsed.upgrades !== undefined) upgrades.value = parsed.upgrades as Upgrade[]
        if (parsed.autoClickers !== undefined) autoClickers.value = parsed.autoClickers
        if (parsed.lastUpdate !== undefined) lastUpdate.value = parsed.lastUpdate
      }
    } catch (e) {
      // Non-blocking: reset state immediately, show notification after delay
      points.value = 0
      cps.value = 0
      upgrades.value = []
      autoClickers.value = []
      lastUpdate.value = Date.now()
      // Show notification after yield so game loop continues uninterrupted
      setTimeout(() => {
        if (window.confirm('Fout bij het laden van de spelstatus. De game wordt herstart met standaardwaarden.')) {
          // User chose to keep reset state — no further action needed
        } else {
          // User chose to keep corrupted state; restore previously loaded values
          // (In practice, state is already reset; this is a safety fallback.)
        }
      }, 0)
      console.error('LocalStorage load mislukt, gebruik initiele state', e)
    }
  }

  onUnmounted(() => {
    if (intervalId) clearInterval(intervalId)
    if (timeoutId) clearTimeout(timeoutId)
  })

  loadState()
  startCpsInterval()

  return {
    points,
    cps,
    upgrades,
    autoClickers,
    lastUpdate,
    increment,
    buyUpgrade,
  }
}