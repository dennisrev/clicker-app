# AGENTS.md — Clicker Game

## Doel
Vue 3 clicker: klik +1pt, koop upgrades, auto-clickers CPS, LocalStorage persist.

## Componenten
- `GameButton` (`click`) → emits 'click' via defineEmits
- `ScoreDisplay` (points, cps) — props down, displays current score
- `UpgradeShop` (upgrades) → emits 'buy' per upgrade
- `ClickerGame` — orchestrates sub-components, installs useGameState
- `useGameState` composable — orchestrates state, CPS interval, LocalStorage persist

## Interfaces (src/types/game.ts)
`Upgrade { id, name, desc, baseCost, count, cps }` | `GameState { points, cps, upgrades[], autoClickers[], lastUpdate }`

## Standaard upgrades (src/composables/useGameState.ts)
- Begint altijd met 3 standaard upgrades: Cursor (baseCost 15, +1pt/klik), Grandma (baseCost 100, +15 CPS), Farm (baseCost 500, +40 CPS)
- Aangepast via `useGameState({ upgrades: [...] })` indien nodig

## Rules & Formules
- Kosten: `Math.floor(baseCost * 1.15 ** count)`
- CPS wordt elke seconde op punten opgeteld via `setInterval`
- Interval **muist altijd** geschaard in `onUnmounted` om memory leaks te voorkomen

## LocalStorage (src/composables/useGameState.ts)
- Sla op met minimaal 500ms debounce via `setTimeout`/`clearTimeout`
- Probeer `JSON.parse`, catch fout → fallback op initiële state
- Altijd `try/catch` rond `JSON.parse` en `JSON.stringify`
- Sla state op na elke verandering (increment, buyUpgrade)
- Bij corruptie LocalStorage: non-blocking confirm-bericht; staat direct hersteld

## Communicatie
- Props down, events up
- Componenten emitten events, orchestrator beheert state

## TypeScript strict modus
- `tsconfig.app.json` stelt `noUnusedLocals: true` en `noUnusedParameters: true`
- `vue-tsc` moet zonder fouten draaien voor feature completion
- Build: `npm run build` draait `vue-tsc -b && vite build`

## Developer commando's
- `npm run dev` — start Vite dev server met HMR
- `npm run build` — type-check + productie build
- `vue-tsc` of `npm run build` — type controleren