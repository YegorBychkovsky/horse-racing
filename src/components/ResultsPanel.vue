<script setup lang="ts">
import { computed, watch } from 'vue'
import { useStore } from 'vuex'
import type { RootState } from '@/store'
import { getRoundLabel } from '@/constants/rounds'
import { logger } from '@/utils/logger'

const store = useStore<RootState>()
const raceResults = computed(() => store.state.race.raceResults.slice())

watch(
  () => store.state.race.raceResults.length,
  (len, prevLen) => {
    logger.log('ResultsPanel: raceResults.length changed', prevLen, '->', len, 'raw ref', store.state.race.raceResults)
  },
  { immediate: true }
)
watch(
  raceResults,
  (arr) => {
    logger.log('ResultsPanel: computed raceResults updated, length=', arr.length, 'roundIndices=', arr.map((r) => r.roundIndex))
  },
  { deep: true, immediate: true }
)
</script>

<template>
  <div class="results-panel">
    <h2 class="panel-title results-title">Results</h2>
    <div class="rounds-list">
      <template v-if="raceResults.length > 0">
        <div
          v-for="result in raceResults"
          :key="result.roundIndex"
          class="round-block"
        >
          <h3 class="round-title">{{ getRoundLabel(result.roundIndex) }}</h3>
          <table class="result-table">
            <thead>
              <tr>
                <th>Pos</th>
                <th>Name</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="entry in result.finishOrder"
                :key="entry.horse.id"
              >
                <td>{{ entry.position }}</td>
                <td>{{ entry.horse.name }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>
      <p v-else class="empty">No results yet.</p>
    </div>
  </div>
</template>

<style scoped>
.results-panel {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-width: 250px;
}

.panel-title {
  margin: 0;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  font-weight: 600;
  flex-shrink: 0;
}

.results-title {
  background: #27ae60;
  color: white;
}

.rounds-list {
  overflow: auto;
  padding: 0.5rem;
  flex: 1;
  min-height: 0;
}

.round-block {
  margin-bottom: 1rem;
}

.round-title {
  margin: 0 0 0.35rem 0;
  font-size: 0.85rem;
  color: #aaa;
  font-weight: 600;
}

.result-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.8rem;
}

.result-table th,
.result-table td {
  padding: 0.25rem 0.4rem;
  text-align: left;
  border: 1px solid #333;
  color: #ccc;
}

.result-table th {
  background: #333;
  color: #ddd;
}

.empty {
  color: #666;
  font-size: 0.85rem;
  padding: 1rem;
  margin: 0;
}
</style>
