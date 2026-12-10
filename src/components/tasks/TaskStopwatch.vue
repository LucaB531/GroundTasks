<script setup>
import { computed } from 'vue'
import { useNow } from '@vueuse/core'
import { formatStopwatch, stopwatchMs } from '../../utils/taskStopwatch'
import { TASK_STATUSES } from '../../constants/taskStatuses'

// Time since the task was assigned, MM:SS.t (hours added from the first
// hour), in fixed-width digits so it doesn't shift while counting. Counts
// every tenth of a second while the task is active; shows the total once it's
// closed or cancelled. Hidden for an older cancelled task, which has no end time saved.
const props = defineProps({
  task: { type: Object, required: true },
})

const now = useNow({ interval: 100 })

const elapsed = computed(() => stopwatchMs(props.task, now.value))

// Green once the task is complete, matching its progress bar.
const isComplete = computed(() => props.task.status === TASK_STATUSES.COMPLETED)
</script>

<template>
  <p v-if="elapsed !== null" class="text-[2.75rem] leading-none font-bold tabular-nums" :class="{ 'text-green-600': isComplete }">{{ formatStopwatch(elapsed) }}</p>
</template>
