import type { MutationTree, ActionTree } from 'vuex'
import type { Horse, ScheduledRound } from '@/types'
import type { RootState } from '@/store'
import { ROUND_DISTANCES, TOTAL_ROUNDS, HORSES_PER_ROUND } from '@/constants/rounds'
import { logger } from '@/utils/logger'

export interface ScheduleState {
  rounds: ScheduledRound[]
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

function pickRandom<T>(array: T[], count: number): T[] {
  return shuffle(array).slice(0, count)
}

const state: ScheduleState = {
  rounds: [],
}

const mutations: MutationTree<ScheduleState> = {
  SET_SCHEDULE(state, rounds: ScheduledRound[]) {
    state.rounds = rounds
  },
}

const actions: ActionTree<ScheduleState, RootState> = {
  generateSchedule({ commit, rootState }) {
    const horses: Horse[] = rootState.horses.list
    logger.log('generateSchedule: horses count=', horses.length, 'need', HORSES_PER_ROUND)
    if (horses.length < HORSES_PER_ROUND) {
      logger.warn('generateSchedule: not enough horses, aborting')
      return
    }
    const rounds: ScheduledRound[] = []
    for (let i = 0; i < TOTAL_ROUNDS; i++) {
      const distance = ROUND_DISTANCES[i]
      if (distance == null) continue
      const participants = pickRandom(horses, HORSES_PER_ROUND)
      rounds.push({
        roundIndex: i,
        distance,
        participants,
      })
    }
    commit('SET_SCHEDULE', rounds)
    logger.log('generateSchedule: created', rounds.length, 'rounds', rounds.map((r) => ({ roundIndex: r.roundIndex, distance: r.distance, participantIds: r.participants.map((p) => p.id) })))
  },
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
}
