import { describe, it, expect } from 'vitest'
import {
  ROUND_DISTANCES,
  TOTAL_ROUNDS,
  HORSES_PER_ROUND,
  TOTAL_HORSES,
  getRoundLabel,
} from '@/constants/rounds'

describe('rounds constants', () => {
  it('ROUND_DISTANCES has 6 values', () => {
    expect(ROUND_DISTANCES).toHaveLength(6)
  })

  it('distances are 1200, 1400, 1600, 1800, 2000, 2200', () => {
    expect([...ROUND_DISTANCES]).toEqual([1200, 1400, 1600, 1800, 2000, 2200])
  })

  it('TOTAL_ROUNDS is 6', () => {
    expect(TOTAL_ROUNDS).toBe(6)
  })

  it('HORSES_PER_ROUND is 10', () => {
    expect(HORSES_PER_ROUND).toBe(10)
  })

  it('TOTAL_HORSES is 20', () => {
    expect(TOTAL_HORSES).toBe(20)
  })

  it('getRoundLabel returns correct format', () => {
    expect(getRoundLabel(0)).toBe('1st Lap - 1200m')
    expect(getRoundLabel(1)).toBe('2nd Lap - 1400m')
    expect(getRoundLabel(2)).toBe('3rd Lap - 1600m')
    expect(getRoundLabel(3)).toBe('4th Lap - 1800m')
  })
})
