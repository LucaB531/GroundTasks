<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useNow } from '@vueuse/core'
import { TASK_STEPS } from '../../constants/taskSteps'
import { TASK_STATUSES } from '../../constants/taskStatuses'
import { lastRecordedStep } from '../../utils/taskProgress'
import { SPLIT_MS, formatSplit, formatStopwatch, stepSplitMs, stopwatchMs } from '../../utils/taskStopwatch'

// Time since the task was assigned, MM:SS (hours added from the first
// hour), in fixed-width digits so it doesn't shift while counting. Ticks once
// a second while the task is active, to spare the battery; shows the total once it's
// closed or cancelled. Hidden for an older cancelled task, which has no end
// time saved.
// Right after Next step, it fades for SPLIT_MS to the time between the
// previous step and the new one (M:SS, e.g. 3:30) in purple (purple-600,
// COLORS.md); after Task complete, to the total time since the assignment in
// green (green-600). Both are centered over the stopwatch.
const props = defineProps({
  task: { type: Object, required: true },
})

const now = useNow({ interval: 1000 })

const elapsed = computed(() => stopwatchMs(props.task, now.value))

// What's on show instead of the stopwatch. The text and color stay after it's
// hidden, so they fade out with it.
const splitShown = ref(false)
const splitText = ref('')
const splitColor = ref('')
let splitTimer = null

function hideSplit() {
  clearTimeout(splitTimer)
  splitShown.value = false
}

// The last recorded step's place in the flow: going up means Next step was
// pressed (shows the split), going down means Previous step (hides it).
const steps = computed(() => TASK_STEPS[props.task.type])
const stepIndex = computed(() => steps.value.indexOf(lastRecordedStep(props.task)))

watch(stepIndex, (index, previousIndex) => {
  hideSplit()
  if (index <= previousIndex) return
  if (props.task.status === TASK_STATUSES.COMPLETED) {
    splitText.value = formatSplit(elapsed.value)
    splitColor.value = 'text-green-600'
  } else {
    splitText.value = formatSplit(stepSplitMs(props.task, steps.value[index - 1].key, steps.value[index].key))
    splitColor.value = 'text-purple-600'
  }
  splitShown.value = true
  splitTimer = setTimeout(hideSplit, SPLIT_MS)
})

onBeforeUnmount(hideSplit)
</script>

<template>
  <!-- Stopwatch and split stacked in one grid cell, cross-fading (300ms): the cell keeps the stopwatch's width, so the shorter split sits centered over it. -->
  <div v-if="elapsed !== null" class="grid text-5xl leading-none font-bold tabular-nums">
    <p class="col-start-1 row-start-1 transition-opacity duration-300" :class="splitShown ? 'opacity-0' : 'opacity-100'">
      {{ formatStopwatch(elapsed) }}
    </p>
    <p
      class="col-start-1 row-start-1 text-center transition-opacity duration-300"
      :class="[splitColor, splitShown ? 'opacity-100' : 'opacity-0']"
      :aria-hidden="!splitShown"
    >
      {{ splitText }}
    </p>
  </div>
</template>
