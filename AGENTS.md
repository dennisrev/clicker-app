# AGENTS.md — Clicker Game

## Doel
Vue 3 clicker: klik +1pt, koop upgrades, auto-clickers CPS, LocalStorage persist.

## Componenten
- `ClickerGame` (orchestrator) → `GameButton` (`click`) / `ScoreDisplay` (points/CPS) / `UpgradeShop` → `UpgradeItem` (`buy`)

## Interfaces (src/types/game.ts)
`Upgrade { id, name, desc, baseCost, count, cps }` | `GameState { points, cps, upgrades[], autoClickers[], lastUpdate }`

## Rules & Formules
- Kosten: `Math.floor(baseCost * 1.15 ** count)`
- CPS wordt elke seconde op punten opgeteld via `setInterval`
- Interval **muist altijd** geschaard in `onUnmounted` om memory leaks te voorkomen

## LocalStorage (src/composables/useGameState.ts)
- Sla op met minimaal 500ms debounce via `setTimeout`/`clearTimeout`
- Probeer `JSON.parse`, catch fout → fallback op initiële state
- Altijd `try/catch` rond `JSON.parse` en `JSON.stringify`
- Sla state op na elke verandering (increment, buyUpgrade)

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