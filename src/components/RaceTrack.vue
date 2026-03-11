<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import type { RootState } from '@/store'
import { getRoundLabel } from '@/constants/rounds'
import HorseOnTrack from '@/components/HorseOnTrack.vue'

const store = useStore<RootState>()

const currentRound = computed(() => {
  const rounds = store.state.schedule.rounds
  const race = store.state.race
  if (rounds.length === 0) return null
  if (!race.isRunning && !race.isPaused && race.raceResults.length > 0) {
    const lastResult = race.raceResults[race.raceResults.length - 1]
    if (!lastResult) return rounds[race.currentRoundIndex] ?? null
    return rounds[lastResult.roundIndex] ?? rounds[race.currentRoundIndex] ?? null
  }
  return rounds[race.currentRoundIndex] ?? null
})

const roundLabel = computed(() => {
  const r = currentRound.value
  if (!r) return '—'
  return getRoundLabel(r.roundIndex)
})

const isRaceRunning = computed(() => store.state.race.isRunning || store.state.race.isPaused)

const displayPositions = computed(() => {
  const race = store.state.race
  const current = currentRound.value
  if (isRaceRunning.value) {
    return race.currentPositions
  }
  const results = race.raceResults
  if (results.length === 0 || !current) {
    return race.currentPositions
  }
  const lastResult = results[results.length - 1]
  if (!lastResult) return race.currentPositions
  const map: Record<string, number> = {}
  lastResult.finishOrder.forEach((entry) => {
    const position = entry.position
    const progress = 50 + ((10 - position) / 9) * 50
    map[entry.horse.id] = progress
  })
  return map
})
</script>

<template>
  <div class="race-track-container">
    <div class="track-header">
      <span class="lap-label">{{ roundLabel }}</span>
      <span class="finish-label">FINISH</span>
    </div>
    <div class="track-wrapper">
      <div class="lanes-bar">
        <div
          v-for="i in 10"
          :key="i"
          class="lane-num"
        >
          {{ i }}
        </div>
      </div>
      <div class="track">
        <div
          v-for="(participant, idx) in currentRound?.participants ?? []"
          :key="participant.id"
          class="lane"
          :style="{ top: `${idx * 10}%` }"
        >
          <HorseOnTrack
            :horse="participant"
            :progress="displayPositions[participant.id] ?? 0"
            :lane-index="idx"
          />
        </div>
      </div>
      <div class="finish-line" />
    </div>
  </div>
</template>

<style scoped>
.race-track-container {
  padding: 1rem;
  height: 100%;
  max-height: 100vh;
  display: flex;
  flex-direction: column;
  min-height: 0;
  box-sizing: border-box;
}

.track-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  color: #bbb;
}

.lap-label {
  font-weight: 600;
}

.finish-label {
  color: #c0392b;
  font-weight: 700;
}

.track-wrapper {
  flex: 1;
  display: flex;
  min-height: 200px;
  position: relative;
  overflow: hidden;
}

.lanes-bar {
  width: 36px;
  background: #1e5c1e;
  border-radius: 4px 0 0 4px;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  padding: 0.25rem 0;
}

.lane-num {
  text-align: center;
  font-size: 0.75rem;
  color: #eee;
  font-weight: 600;
}

.track {
  flex: 1;
  background: #3d3d3d;
  position: relative;
  border: 1px solid #555;
  border-left: none;
  overflow: hidden;
}

.lane {
  position: absolute;
  left: 0;
  right: 0;
  height: 10%;
  border-bottom: 1px dashed #555;
  box-sizing: border-box;
  overflow: hidden;
}

.lane:last-child {
  border-bottom: none;
}

.finish-line {
  width: 8px;
  background: #c0392b;
  flex-shrink: 0;
  border-radius: 0 4px 4px 0;
}
</style>
