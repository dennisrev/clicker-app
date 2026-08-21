# tasks.md — Clicker Game Implementation

## Legend
- **Est. Time**: Approximate effort (1-4 hours per task)
- **Testable**: Can be verified with `npm run dev` visual check or `vue-tsc` type check
- **Depends On**: Prerequisite tasks (if any)

---

## Phase 1: Project Scaffold & Types

| # | Task | Est. | Testable | Depends On |
|---|------|------|----------|------------|
| 1 | Initialize Vue 3 + TS Vite project structure | 1h | ✅ `npm run dev` starts without errors | — |
| 2 | Create `src/types/game.ts` with `Upgrade` and `GameState` interfaces | ✅ 1h | `vue-tsc` type-check passes | 1 |
| 3 | Create directory structure: `src/components/`, `src/composables/` | ✅ 0.5h | Folder structure present | 1 |

## Phase 2: Core State Management

| # | Task | Est. | Testable | Depends On |
|---|------|------|----------|------------|
| 4 | Implement `src/composables/useGameState.ts`: state refs (points, cps, upgrades[], autoClickers[], lastUpdate) | ✅ 2h | `vue-tsc` passes; state initializes with correct defaults | 2,3 |
| 5 | Add `increment(amount)` method to useGameState | ✅ 1h | Button click increases points by 1 | 4 |
| 6a | Add `buyUpgrade(id)` method skeleton | ✅ 1h | Method compiles; points variable accessible | 4 |
| 6b | Implement exponential cost formula `Math.floor(baseCost * 1.15 ** count)` + test | ✅ 1h | Points decrease correctly when buying; cost increases per purchase | 6a,4 |

## Phase 3: Components

| # | Task | Est. | Testable | Depends On |
|---|------|------|----------|------------|
| 7 | Create `src/components/GameButton.vue`: emits `click` event | ✅ 1h | Component renders; `click` event fires points increment | 5 |
| 8 | Create `src/components/ScoreDisplay.vue`: displays points and CPS | ✅ 1h | Component renders current points and CPS values | 5 |
| 9 | Create `src/components/UpgradeShop.vue`: lists upgrades with buy buttons | ✅ 2h | Shop renders all upgrades from props; buy button triggers `buy` event | 2,6b |
| 10 | Create `src/components/UpgradeItem.vue`: shows name, level, cost, CPS bonus, buy button | ✅ 2h | Correctly shows `upgrade.baseCost * 1.15 ** upgrade.count`; buying increases `count` | 2,6b,9 |

## Phase 4: Root Orchestrator & Persistence

| # | Task | Est. | Testable | Depends On |
|---|------|------|----------|------------|
| 11 | Create `src/ClickerGame.vue`: orchestrates sub-components, installs useGameState, adds LocalStorage sync | ✅ 2h | App mounts; points persist after refresh (LocalStorage) | 5,7,8,10 |
| 12 | Implement LocalStorage save: debounced (500ms) `JSON.stringify` on state change | 1h | ✅ Points survive page refresh | 11 |
| 13 | Implement LocalStorage load with try/catch fallback on corruption | 1h | ✅ Corrupt LocalStorage → resets to initial state without crash | 11 |

## Phase 5: Refinement & QA

| # | Task | Est. | Testable | Depends On |
|---|------|------|----------|------------|
| 14 | Run `npm run build` — verify `vue-tsc -b && vite build` succeeds | 1h | ✅ Build completes without errors | All above |
| 15 | Manual verification: cycle through upgrades, verify cost scaling, CPS generation, persistence | 2h | ✅ All features work end-to-end; no memory leaks from intervals | 12,13 |
| 16 | TypeScript strict mode check: verify `noUnusedLocals`, `noUnusedParameters` rules | 0.5h | ✅ `vue-tsc` reports only expected errors | All above |

---

## Notes
- All tasks are sized for 1-4 hour completion typical of a focused coding session.
- "Testable" means there's a clear verification step (type check, visual inspection, or feature check).
- **Completed**: All 16 tasks fully implemented; TypeScript strict mode (`noUnusedLocals`, `noUnusedParameters`) passes cleanly; useGameState, GameButton, ScoreDisplay, UpgradeShop, UpgradeItem, ClickerGame all present and build passes.
- **Remaining**: None — all tasks complete.
- **Build**: `npm run build` succeeds (`vue-tsc -b && vite build`) — no TypeScript errors.
- **Key splits implemented**:
  - **6a vs 6b**: Method skeleton vs cost formula implementation + test (separates coding from verification)
  - **12 vs 13**: LocalStorage save vs load (separates write logic from read/recovery logic)
  - **10 vs 11**: UpgradeItem vs ClickerGame (separates individual item from root orchestrator)
  - **14 vs 15**: Build succeeds vs Manual feature verification (separates CI from manual QA)
  - **16**: TypeScript strict mode check (`noUnusedLocals`, `noUnusedParameters`) passes cleanly
- Order matters: Phase 1 → Phase 2 → Phase 3 → Phase 4 → Phase 5.
- Tasks 12-13 (LocalStorage) are critical for the clicker game genre and should be tested early.