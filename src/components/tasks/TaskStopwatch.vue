<script setup>
import { computed } from 'vue'
import { useNow } from '@vueuse/core'
import { formatStopwatch, stopwatchMs } from '../../utils/taskStopwatch'

// Time since the task was assigned, MM:SS (hours added from the first
// hour). Counts every second while the task is active;
// shows the total once it's closed or cancelled. Hidden for
// an older cancelled task, which has no end time saved.
const props = defineProps({
  task: { type: Object, required: true },
})

const now = useNow({ interval: 1000 })

const elapsed = computed(() => stopwatchMs(props.task, now.value))
</script>

<template>
  <p v-if="elapsed !== null" class="text-[2.75rem] leading-none">{{ formatStopwatch(elapsed) }}</p>
</template>
