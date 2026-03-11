import { describe, it, expect, beforeEach } from 'vitest'
import { createStore } from 'vuex'
import horses from '@/store/modules/horses'
import schedule from '@/store/modules/schedule'
import race from '@/store/modules/race'
import type { RootState } from '@/store'
import { ROUND_DISTANCES, HORSES_PER_ROUND, TOTAL_ROUNDS } from '@/constants/rounds'

function createTestStore() {
  return createStore<RootState>({
    modules: { horses, schedule, race },
  })
}

describe('schedule store', () => {
  let store: ReturnType<typeof createTestStore>

  beforeEach(async () => {
    store = createTestStore()
    await store.dispatch('horses/generateHorses')
  })

  it('generateSchedule creates 6 rounds', async () => {
    await store.dispatch('schedule/generateSchedule')
    expect(store.state.schedule.rounds).toHaveLength(TOTAL_ROUNDS)
  })

  it('each round has correct distance', async () => {
    await store.dispatch('schedule/generateSchedule')
    const rounds = store.state.schedule.rounds
    rounds.forEach((round, i) => {
      expect(round.distance).toBe(ROUND_DISTANCES[i])
    })
  })

  it('each round has 10 participants', async () => {
    await store.dispatch('schedule/generateSchedule')
    const rounds = store.state.schedule.rounds
    for (const round of rounds) {
      expect(round.participants).toHaveLength(HORSES_PER_ROUND)
    }
  })

  it('participants in a round have no duplicates', async () => {
    await store.dispatch('schedule/generateSchedule')
    const rounds = store.state.schedule.rounds
    for (const round of rounds) {
      const ids = round.participants.map((p) => p.id)
      expect(new Set(ids).size).toBe(ids.length)
    }
  })
})
