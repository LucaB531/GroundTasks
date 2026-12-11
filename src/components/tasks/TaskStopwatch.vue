<script setup>
import { computed } from 'vue'
import { useNow } from '@vueuse/core'
import { formatStopwatch, stopwatchMs } from '../../utils/taskStopwatch'

// Time since the task was assigned, MM:SS.t (hours added from the first
// hour), in fixed-width digits so it doesn't shift while counting. Counts
// every tenth of a second while the task is active; shows the total once it's
// closed or cancelled. Hidden for an older cancelled task, which has no end
// time saved.
const props = defineProps({
  task: { type: Object, required: true },
})

const now = useNow({ interval: 100 })

const elapsed = computed(() => stopwatchMs(props.task, now.value))
</script>

<template>
  <p v-if="elapsed !== null" class="text-5xl leading-none font-bold tabular-nums">{{ formatStopwatch(elapsed) }}</p>
</template>
