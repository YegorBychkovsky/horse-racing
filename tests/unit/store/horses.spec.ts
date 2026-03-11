import { describe, it, expect, beforeEach } from 'vitest'
import { createStore } from 'vuex'
import horses from '@/store/modules/horses'
import type { RootState } from '@/store'
import schedule from '@/store/modules/schedule'
import race from '@/store/modules/race'

function createTestStore() {
  return createStore<RootState>({
    modules: { horses, schedule, race },
  })
}

describe('horses store', () => {
  let store: ReturnType<typeof createTestStore>

  beforeEach(() => {
    store = createTestStore()
  })

  it('generateHorses creates 20 horses', async () => {
    await store.dispatch('horses/generateHorses')
    expect(store.state.horses.list).toHaveLength(20)
  })

  it('each horse has id, name, condition, color', async () => {
    await store.dispatch('horses/generateHorses')
    const list = store.state.horses.list
    for (const horse of list) {
      expect(horse).toHaveProperty('id')
      expect(horse).toHaveProperty('name')
      expect(horse).toHaveProperty('condition')
      expect(horse).toHaveProperty('color')
      expect(typeof horse.id).toBe('string')
      expect(typeof horse.name).toBe('string')
      expect(typeof horse.condition).toBe('number')
      expect(typeof horse.color).toBe('string')
    }
  })

  it('condition is between 1 and 100', async () => {
    await store.dispatch('horses/generateHorses')
    const list = store.state.horses.list
    for (const horse of list) {
      expect(horse.condition).toBeGreaterThanOrEqual(1)
      expect(horse.condition).toBeLessThanOrEqual(100)
    }
  })

  it('horse colors are unique', async () => {
    await store.dispatch('horses/generateHorses')
    const colors = store.state.horses.list.map((h) => h.color)
    const unique = new Set(colors)
    expect(unique.size).toBe(colors.length)
  })
})
