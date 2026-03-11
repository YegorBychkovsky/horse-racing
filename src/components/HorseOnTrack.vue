<script setup lang="ts">
import { computed } from 'vue'
import type { Horse } from '@/types'
import horseSvgUrl from '@/assets/horse-running-silhouette-svgrepo-com.svg?url'

const props = defineProps<{
  horse: Horse
  progress: number
  laneIndex: number
}>()

const HORSE_WIDTH_PX = 28

const positionStyle = computed(() => {
  const progress = Math.min(100, Math.max(0, props.progress))
  if (progress >= 100) {
    return { left: 'auto', right: `${HORSE_WIDTH_PX}px` }
  }
  return {
    left: `calc((100% - ${HORSE_WIDTH_PX * 2}px) * ${progress} / 100)`,
    right: 'auto',
  }
})

const horseSilhouetteStyle = computed(() => ({
  maskImage: `url(${horseSvgUrl})`,
  WebkitMaskImage: `url(${horseSvgUrl})`,
  backgroundColor: props.horse.color.toLowerCase(),
}))
</script>

<template>
  <div
    class="horse-runner"
    :class="`lane-${laneIndex}`"
    :style="positionStyle"
  >
    <div
      class="horse-silhouette"
      :style="horseSilhouetteStyle"
    />
  </div>
</template>

<style scoped>
.horse-runner {
  position: absolute;
  top: 0;
  transition: left 0.1s linear, right 0.1s linear;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  z-index: 2;
}

.horse-silhouette {
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  opacity: 0.95;
  mask-size: contain;
  mask-repeat: no-repeat;
  mask-position: center;
  -webkit-mask-size: contain;
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: center;
}
</style>
