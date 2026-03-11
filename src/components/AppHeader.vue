<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import type { RootState } from '@/store'
import { logger } from '@/utils/logger'

const store = useStore<RootState>()

const isRunning = computed(() => store.state.race.isRunning)
const isPaused = computed(() => store.state.race.isPaused)
const hasSchedule = computed(() => store.state.schedule.rounds.length > 0)
const buttonLabel = computed(() => {
  if (!isRunning.value) return 'Start'
  return isPaused.value ? 'Resume' : 'Pause'
})

function generateProgram() {
  logger.log('AppHeader: generateProgram clicked')
  store.dispatch('schedule/generateSchedule')
  store.dispatch('race/resetRace')
}

function toggleStartPause() {
  if (!hasSchedule.value) {
    logger.log('AppHeader: toggleStartPause ignored (no schedule)')
    return
  }
  if (!isRunning.value) {
    logger.log('AppHeader: START clicked')
    store.dispatch('race/resetPositionsForRound')
    store.dispatch('race/startRace')
  } else {
    if (isPaused.value) {
      logger.log('AppHeader: RESUME clicked')
      store.dispatch('race/resumeRace')
    } else {
      logger.log('AppHeader: PAUSE clicked')
      store.dispatch('race/pauseRace')
    }
  }
}
</script>

<template>
  <header class="header">
    <h1 class="title">Horse Racing</h1>
    <div class="actions">
      <button
        class="btn btn-generate"
        :disabled="isRunning"
        @click="generateProgram"
      >
        GENERATE PROGRAM
      </button>
      <button
        class="btn btn-start"
        :disabled="!hasSchedule"
        @click="toggleStartPause"
      >
        {{ buttonLabel }}
      </button>
    </div>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  background: #c0392b;
  color: white;
  flex-shrink: 0;
}

.title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
}

.actions {
  display: flex;
  gap: 0.75rem;
}

.btn {
  padding: 0.5rem 1rem;
  font-weight: 600;
  font-size: 0.85rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.2);
  color: white;
}

.btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.35);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-generate {
  background: #8e44ad;
}

.btn-generate:hover:not(:disabled) {
  background: #9b59b6;
}

.btn-start {
  background: #27ae60;
}

.btn-start:hover:not(:disabled) {
  background: #2ecc71;
}
</style>
