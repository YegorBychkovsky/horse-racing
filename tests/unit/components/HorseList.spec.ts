import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createStore } from 'vuex'
import type { RootState } from '@/store'
import horses from '@/store/modules/horses'
import schedule from '@/store/modules/schedule'
import race from '@/store/modules/race'
import HorseList from '@/components/HorseList.vue'

function createTestStore() {
  return createStore<RootState>({
    modules: { horses, schedule, race },
  })
}

describe('HorseList', () => {
  let store: ReturnType<typeof createTestStore>

  beforeEach(async () => {
    store = createTestStore()
    await store.dispatch('horses/generateHorses')
  })

  it('renders panel title', () => {
    const wrapper = mount(HorseList, {
      global: {
        plugins: [store],
      },
    })
    expect(wrapper.text()).toContain('Horse List')
  })

  it('renders table headers', () => {
    const wrapper = mount(HorseList, {
      global: {
        plugins: [store],
      },
    })
    expect(wrapper.text()).toContain('Name')
    expect(wrapper.text()).toContain('Condition')
    expect(wrapper.text()).toContain('Color')
  })

  it('renders 20 horse rows', () => {
    const wrapper = mount(HorseList, {
      global: {
        plugins: [store],
      },
    })
    const rows = wrapper.findAll('tbody tr')
    expect(rows).toHaveLength(20)
  })
})
