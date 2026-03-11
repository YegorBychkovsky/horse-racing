import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createStore } from 'vuex'
import type { RootState } from '@/store'
import horses from '@/store/modules/horses'
import schedule from '@/store/modules/schedule'
import race from '@/store/modules/race'
import AppHeader from '@/components/AppHeader.vue'

function createTestStore() {
  return createStore<RootState>({
    modules: { horses, schedule, race },
  })
}

describe('AppHeader', () => {
  let store: ReturnType<typeof createTestStore>

  beforeEach(async () => {
    store = createTestStore()
    await store.dispatch('horses/generateHorses')
  })

  it('renders title Horse Racing', () => {
    const wrapper = mount(AppHeader, {
      global: {
        plugins: [store],
      },
    })
    expect(wrapper.text()).toContain('Horse Racing')
  })

  it('has GENERATE PROGRAM button', () => {
    const wrapper = mount(AppHeader, {
      global: {
        plugins: [store],
      },
    })
    expect(wrapper.text()).toContain('GENERATE PROGRAM')
  })

  it('has start/pause control button', () => {
    const wrapper = mount(AppHeader, {
      global: {
        plugins: [store],
      },
    })
    const startBtn = wrapper.find('.btn-start')
    expect(startBtn.exists()).toBe(true)
    const label = startBtn.text()
    expect(['Start', 'Pause', 'Resume']).toContain(label)
  })

  it('generate button is not disabled initially', () => {
    const wrapper = mount(AppHeader, {
      global: {
        plugins: [store],
      },
    })
    const btn = wrapper.find('.btn-generate')
    expect(btn.attributes('disabled')).toBeUndefined()
  })
})
