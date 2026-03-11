export const ROUND_DISTANCES = [1200, 1400, 1600, 1800, 2000, 2200] as const

export const TOTAL_ROUNDS = 6

export const HORSES_PER_ROUND = 10

export const TOTAL_HORSES = 20

export function getRoundLabel(roundIndex: number): string {
  const suffixes = ['st', 'nd', 'rd', 'th', 'th', 'th']
  const suffix = suffixes[roundIndex] ?? 'th'
  const distance = ROUND_DISTANCES[roundIndex]
  return `${roundIndex + 1}${suffix} Lap - ${distance}m`
}
