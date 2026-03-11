import type { MutationTree, ActionTree } from 'vuex'
import type { Horse } from '@/types'
import { getHorseNames } from '@/composables/useHorseNames'
import { HORSE_COLORS } from '@/constants/colors'
import { TOTAL_HORSES } from '@/constants/rounds'
import { logger } from '@/utils/logger'

export interface HorsesState {
  list: Horse[]
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function shuffle<T>(array: T[]): T[] {
  const result = [...array]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = result[i]!
    result[i] = result[j]!
    result[j] = tmp
  }
  return result
}

const state: HorsesState = {
  list: [],
}

const mutations: MutationTree<HorsesState> = {
  SET_HORSES(state, horses: Horse[]) {
    state.list = horses
  },
}

const actions: ActionTree<HorsesState, unknown> = {
  generateHorses({ commit }) {
    const names = getHorseNames()
    const shuffledNames = shuffle(names).slice(0, TOTAL_HORSES)
    const horses: Horse[] = shuffledNames.map((name, index) => ({
      id: `horse-${index + 1}`,
      name,
      condition: randomInt(1, 100),
      color: HORSE_COLORS[index] ?? 'Black',
    }))
    commit('SET_HORSES', horses)
    logger.log('generateHorses: created', horses.length, 'horses', { sample: horses.slice(0, 2).map((h) => ({ id: h.id, name: h.name, condition: h.condition, color: h.color })) })
  },
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
}
