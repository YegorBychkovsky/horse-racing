<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import type { RootState } from '@/store'
import { getRoundLabel } from '@/constants/rounds'

const store = useStore<RootState>()
const rounds = computed(() => store.state.schedule.rounds)
</script>

<template>
  <div class="program-panel">
    <h2 class="panel-title program-title">Program</h2>
    <div class="rounds-list">
      <div
        v-for="round in rounds"
        :key="round.roundIndex"
        class="round-block"
      >
        <h3 class="round-title">{{ getRoundLabel(round.roundIndex) }}</h3>
        <table class="result-table">
          <thead>
            <tr>
              <th>Pos</th>
              <th>Name</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(p, idx) in round.participants"
              :key="p.id"
            >
              <td>{{ idx + 1 }}</td>
              <td>{{ p.name }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.program-panel {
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

.program-title {
  background: #2980b9;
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
</style>
