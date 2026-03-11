<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useStore } from 'vuex'
import type { RootState } from '@/store'
import { useRaceSimulation } from '@/composables/useRaceSimulation'
import { logger } from '@/utils/logger'
import AppHeader from '@/components/AppHeader.vue'
import HorseList from '@/components/HorseList.vue'
import RaceTrack from '@/components/RaceTrack.vue'
import ProgramPanel from '@/components/ProgramPanel.vue'
import ResultsPanel from '@/components/ResultsPanel.vue'

const store = useStore<RootState>()
const { start: startSimulation, cancel: cancelSimulation } = useRaceSimulation(store)

onMounted(() => {
  logger.log('App: mounted, generating horses')
  store.dispatch('horses/generateHorses')
})

watch(
  () => store.state.race.isRunning,
  (isRunning) => {
    logger.log('App: isRunning changed to', isRunning)
    if (isRunning) {
      startSimulation()
    } else {
      cancelSimulation()
    }
  }
)
</script>

<template>
  <div class="app">
    <AppHeader />
    <div class="main">
      <aside class="panel horse-list-panel">
        <HorseList />
      </aside>
      <main class="track-area">
        <RaceTrack />
      </main>
      <aside class="panel right-panel">
        <ProgramPanel />
        <ResultsPanel />
      </aside>
    </div>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main {
  flex: 1;
  display: grid;
  grid-template-columns: 300px 1fr 1fr;
  gap: 0;
  min-height: 0;
}

.panel {
  overflow: auto;
  border: 1px solid #444;
  background: #1e1e1e;
}

.horse-list-panel {
  border-right: none;
  max-height: 100vh;
}

.right-panel {
  border-left: none;
  display: flex;
  gap: 0;
  max-height: 100vh;
}

.track-area {
  min-width: 0;
  background: #2a2a2a;
}
</style>
