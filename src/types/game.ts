export interface Upgrade {
  id: string
  name: string
  desc: string
  baseCost: number
  count: number
  cps: number
}

export interface GameState {
  points: number
  cps: number
  upgrades: Upgrade[]
  autoClickers: number[]
  lastUpdate: number
}