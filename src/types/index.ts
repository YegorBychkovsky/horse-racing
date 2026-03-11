export interface Horse {
  id: string
  name: string
  condition: number
  color: string
}

export interface ScheduledRound {
  roundIndex: number
  distance: number
  participants: Horse[]
}

export interface RaceResultEntry {
  position: number
  horse: Horse
}

export interface RoundResult {
  roundIndex: number
  distance: number
  finishOrder: RaceResultEntry[]
}

export type PositionMap = Record<string, number>
