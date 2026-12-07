<script setup>
import { computed } from 'vue'
import { useNow } from '@vueuse/core'
import { formatStopwatch, stopwatchMs } from '../../utils/taskStopwatch'
import { TASK_STATUSES } from '../../constants/taskStatuses'

// Time since the task was assigned, H:MM:SS. Counts every second while the
// task is active; shows the total once it's closed or cancelled. Hidden for
// an older cancelled task, which has no end time saved. Below it, a looping
// progress bar plays while the task is active.
const props = defineProps({
  task: { type: Object, required: true },
})

const now = useNow({ interval: 1000 })

const elapsed = computed(() => stopwatchMs(props.task, now.value))
const running = computed(() => props.task.status === TASK_STATUSES.ACTIVE)
</script>

<template>
  <p v-if="elapsed !== null">{{ formatStopwatch(elapsed) }}</p>
  <!-- No value: Nuxt UI's looping (indeterminate) animation. -->
  <UProgress v-if="running" animation="carousel-inverse" />
</template>
