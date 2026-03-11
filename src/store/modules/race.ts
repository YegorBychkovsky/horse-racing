import type { MutationTree, ActionTree } from 'vuex'
import type { RoundResult, PositionMap } from '@/types'
import type { RootState } from '@/store'
import { logger } from '@/utils/logger'

export interface RaceState {
  currentRoundIndex: number
  currentPositions: PositionMap
  finishedOrder: string[]
  raceResults: RoundResult[]
  isRunning: boolean
  isPaused: boolean
  animationFrameId: number | null
}

const state: RaceState = {
  currentRoundIndex: 0,
  currentPositions: {},
  finishedOrder: [],
  raceResults: [],
  isRunning: false,
  isPaused: false,
  animationFrameId: null,
}

const mutations: MutationTree<RaceState> = {
  SET_CURRENT_ROUND_INDEX(state, index: number) {
    state.currentRoundIndex = index
  },
  SET_POSITIONS(state, positions: PositionMap) {
    state.currentPositions = { ...positions }
  },
  UPDATE_POSITION(state, { id, progress }: { id: string; progress: number }) {
    state.currentPositions[id] = Math.min(100, Math.max(0, progress))
  },
  SET_FINISHED_ORDER(state, order: string[]) {
    state.finishedOrder = order
  },
  CLEAR_FINISHED_ORDER(state) {
    state.finishedOrder = []
  },
  ADD_ROUND_RESULT(state, result: RoundResult) {
    const prevLength = state.raceResults.length
    state.raceResults = [...state.raceResults, result]
    logger.log('mutation ADD_ROUND_RESULT: roundIndex=', result.roundIndex, 'prevLength=', prevLength, 'newLength=', state.raceResults.length, 'state.raceResults ref changed')
  },
  SET_RACE_RESULTS(state, results: RoundResult[]) {
    state.raceResults = results
  },
  SET_IS_RUNNING(state, value: boolean) {
    state.isRunning = value
  },
  SET_IS_PAUSED(state, value: boolean) {
    state.isPaused = value
  },
  SET_ANIMATION_FRAME_ID(state, id: number | null) {
    state.animationFrameId = id
  },
  RESET_RACE(state) {
    logger.log('mutation RESET_RACE: clearing raceResults (was', state.raceResults.length, 'items)')
    state.currentRoundIndex = 0
    state.currentPositions = {}
    state.finishedOrder = []
    state.raceResults = []
    state.isRunning = false
    state.isPaused = false
    state.animationFrameId = null
  },
}

const actions: ActionTree<RaceState, RootState> = {
  resetPositionsForRound({ commit, rootState }) {
    const schedule = rootState.schedule.rounds
    const roundIndex = rootState.race.currentRoundIndex
    const round = schedule[roundIndex]
    if (!round) {
      logger.warn('resetPositionsForRound: no round at index', roundIndex)
      return
    }
    const positions: PositionMap = {}
    round.participants.forEach((h) => {
      positions[h.id] = 0
    })
    commit('SET_POSITIONS', positions)
    logger.log('resetPositionsForRound: round', roundIndex, 'distance', round.distance, 'participants', round.participants.map((p) => p.id))
  },
  setPositions({ commit }, positions: PositionMap) {
    commit('SET_POSITIONS', positions)
  },
  addRoundResult({ commit, state }, result: RoundResult) {
    logger.log('action addRoundResult: before commit, roundIndex=', result.roundIndex)
    commit('ADD_ROUND_RESULT', result)
    logger.log('action addRoundResult: after commit, state.raceResults.length=', state.raceResults.length)
  },
  setCurrentRoundIndex({ commit }, index: number) {
    commit('SET_CURRENT_ROUND_INDEX', index)
    logger.log('setCurrentRoundIndex:', index)
  },
  startRace({ commit }) {
    commit('SET_IS_RUNNING', true)
    commit('SET_IS_PAUSED', false)
    logger.log('startRace')
  },
  pauseRace({ commit }) {
    commit('SET_IS_PAUSED', true)
    logger.log('pauseRace')
  },
  resumeRace({ commit }) {
    commit('SET_IS_PAUSED', false)
    logger.log('resumeRace')
  },
  stopRace({ commit }) {
    commit('SET_IS_RUNNING', false)
    commit('SET_IS_PAUSED', false)
    commit('SET_ANIMATION_FRAME_ID', null)
    logger.log('stopRace')
  },
  setAnimationFrameId({ commit }, id: number | null) {
    commit('SET_ANIMATION_FRAME_ID', id)
  },
  clearFinishedOrder({ commit }) {
    commit('CLEAR_FINISHED_ORDER')
  },
  setFinishedOrder({ commit }, order: string[]) {
    commit('SET_FINISHED_ORDER', order)
  },
  resetRace({ commit }) {
    commit('RESET_RACE')
    logger.log('resetRace')
  },
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
}
