import { createStore } from 'vuex'
import horses, { type HorsesState } from './modules/horses'
import schedule, { type ScheduleState } from './modules/schedule'
import race, { type RaceState } from './modules/race'

export interface RootState {
  horses: HorsesState
  schedule: ScheduleState
  race: RaceState
}

export default createStore<RootState>({
  modules: {
    horses,
    schedule,
    race,
  },
})
