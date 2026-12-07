<script setup>
import { computed } from 'vue'
import { TASK_STEPS } from '../../constants/taskSteps'
import { lastRecordedStep } from '../../utils/taskProgress'

// The task's step flow as a vertical Nuxt UI Timeline, full width and full
// height (the steps share the height equally). Display only: each step shows
// its number, or a check and its recorded time once done. The highlighted
// step is the last one recorded, so a new task highlights only Assigned
// (set when the task is created).
const props = defineProps({
  task: { type: Object, required: true },
})

const steps = computed(() => TASK_STEPS[props.task.type])

const items = computed(() =>
  steps.value.map((step, index) => ({
    value: step.key,
    title: step.button ?? step.label,
    date: props.task[step.key] ?? undefined,
    icon: props.task[step.key] ? 'i-lucide-check' : undefined,
    avatar: { text: String(index + 1) },
  })),
)

// The highlighted step: the furthest step in the flow that has a time.
// The Timeline also colours every step before it as done.
const current = computed(() => lastRecordedStep(props.task)?.key)
</script>

<template>
  <UTimeline :model-value="current" :items="items" class="flex-1" />
</template>
