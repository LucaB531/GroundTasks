<script setup>
import { computed } from 'vue'
import { TASK_STEPS } from '../../constants/taskSteps'

// Footer of a completed or cancelled task card: the time of every step in the
// task type's flow ("-" for a step the task never reached, as on a cancelled
// one), in two columns, then the remarks when there are any.
const props = defineProps({
  task: { type: Object, required: true },
})

// HH:MM only: the seconds don't fit the two columns on a phone (the card
// shows them on the last step's time).
const stepTimes = computed(() =>
  TASK_STEPS[props.task.type].map((step) => ({ ...step, time: props.task[step.key]?.slice(0, 5) ?? '-' })),
)
</script>

<template>
  <div class="space-y-3 text-sm">
    <!-- Two columns, filled top to bottom: label on the left, time on the right; labels one size smaller (text-xs, like the "… at" line) and on one line, so the rows stay level on a phone. -->
    <dl class="grid grid-flow-col grid-cols-2 grid-rows-3 gap-x-4 gap-y-1">
      <div v-for="step in stepTimes" :key="step.key" class="flex items-baseline justify-between gap-2">
        <dt class="text-xs whitespace-nowrap text-muted">{{ step.label }}</dt>
        <dd class="tabular-nums">{{ step.time }}</dd>
      </div>
    </dl>
    <div v-if="task.remarks">
      <p class="text-xs text-muted">Remarks</p>
      <!-- whitespace-pre-line keeps the line breaks typed in the remarks. -->
      <p class="whitespace-pre-line">{{ task.remarks }}</p>
    </div>
  </div>
</template>
