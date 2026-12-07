<script setup>
import { computed } from 'vue'
import { useNow } from '@vueuse/core'
import { formatStopwatch, stopwatchMs } from '../../utils/taskStopwatch'

// Time since the task was assigned, H:MM:SS. Counts every second while the
// task is active; shows the total once it's closed or cancelled. Hidden for
// an older cancelled task, which has no end time saved.
const props = defineProps({
  task: { type: Object, required: true },
})

const now = useNow({ interval: 1000 })

const elapsed = computed(() => stopwatchMs(props.task, now.value))
</script>

<template>
  <div v-if="elapsed !== null">
    <p class="text-sm text-muted">Time</p>
    <p class="text-4xl">{{ formatStopwatch(elapsed) }}</p>
  </div>
</template>
