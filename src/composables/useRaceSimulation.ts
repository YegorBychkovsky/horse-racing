import { type Store } from 'vuex'
import type { RootState } from '@/store'
import type { RoundResult, RaceResultEntry } from '@/types'
import { ROUND_DISTANCES } from '@/constants/rounds'
import { logger } from '@/utils/logger'

const TICK_MS = 80
const BASE_SPEED = 10
const RANDOM_FACTOR = 1.2

function getSpeed(condition: number): number {
  const normalized = condition / 100
  const random = (Math.random() - 0.5) * 2 * RANDOM_FACTOR
  return BASE_SPEED * normalized + random
}

export function useRaceSimulation(store: Store<RootState>) {
  let lastTime = 0
  let rafId: number

  function tick(timestamp: number) {
    if (!store.state.race.isRunning || store.state.race.isPaused) {
      return
    }
    const delta = lastTime ? timestamp - lastTime : TICK_MS
    lastTime = timestamp

    const { schedule, race } = store.state
    const roundIndex = race.currentRoundIndex
    const round = schedule.rounds[roundIndex]
    if (!round) {
      logger.warn('tick: no round at index', roundIndex, ', stopping race')
      store.dispatch('race/stopRace')
      return
    }

    const positions = { ...race.currentPositions }
    const participants = round.participants
    const finishedOrder = [...race.finishedOrder]

    const notYetFinished = participants.filter((h: { id: string }) => !finishedOrder.includes(h.id))
    notYetFinished.sort((a: { id: string }, b: { id: string }) => (positions[b.id] ?? 0) - (positions[a.id] ?? 0))

    let allFinished = true
    for (const horse of notYetFinished) {
      const current = positions[horse.id] ?? 0
      const speed = getSpeed(horse.condition)
      const progress = current + speed * (delta / TICK_MS)
      const newProgress = Math.min(100, progress)
      positions[horse.id] = newProgress
      if (newProgress >= 100) {
        finishedOrder.push(horse.id)
      } else {
        allFinished = false
      }
    }

    store.commit('race/SET_POSITIONS', positions)
    store.commit('race/SET_FINISHED_ORDER', finishedOrder)

    if (allFinished) {
      lastTime = 0
      store.dispatch('race/setAnimationFrameId', null)

      const finishOrderEntries: RaceResultEntry[] = finishedOrder.map((id, index) => {
        const horse = participants.find((p: { id: string }) => p.id === id)!
        return { position: index + 1, horse }
      })

      const distance = ROUND_DISTANCES[roundIndex]
      const result: RoundResult = {
        roundIndex,
        distance: distance ?? 0,
        finishOrder: finishOrderEntries,
      }
      logger.log('simulation: round finished', roundIndex + 1, '/', schedule.rounds.length, 'finishOrder:', finishOrderEntries.map((e) => e.horse.name))
      store.dispatch('race/addRoundResult', result)
      logger.log('simulation: after addRoundResult, store.state.race.raceResults.length=', store.state.race.raceResults.length)
      store.commit('race/CLEAR_FINISHED_ORDER')

      const nextIndex = roundIndex + 1
      if (nextIndex >= schedule.rounds.length) {
        logger.log('simulation: all rounds done, race over')
        store.dispatch('race/stopRace')
        store.dispatch('race/setCurrentRoundIndex', 0)
        return
      }

      logger.log('simulation: starting next round', nextIndex + 1)
      store.dispatch('race/setCurrentRoundIndex', nextIndex)
      store.dispatch('race/resetPositionsForRound')
      lastTime = 0
    }

    rafId = requestAnimationFrame(tick)
    store.dispatch('race/setAnimationFrameId', rafId)
  }

  function start() {
    lastTime = 0
    const roundIndex = store.state.race.currentRoundIndex
    logger.log('simulation: start, currentRoundIndex=', roundIndex)
    rafId = requestAnimationFrame(tick)
    store.dispatch('race/setAnimationFrameId', rafId)
  }

  function cancel() {
    logger.log('simulation: cancel')
    if (rafId) {
      cancelAnimationFrame(rafId)
    }
    store.dispatch('race/setAnimationFrameId', null)
  }

  return { start, cancel, tick }
}
