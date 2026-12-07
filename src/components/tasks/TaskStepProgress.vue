<script setup>
import { computed } from 'vue'
import { TASK_STEPS } from '../../constants/taskSteps'
import { lastRecordedStep } from '../../utils/taskProgress'

// Where the task is in its step flow: a statement about the last recorded
// step ("Assigned at 18:01"), then a progress bar with one unit per step,
// filled up to that step.
const props = defineProps({
  task: { type: Object, required: true },
})

const steps = computed(() => TASK_STEPS[props.task.type])
const lastStep = computed(() => lastRecordedStep(props.task))

// Steps done, counting Assigned: 1 for a new task, all of them once closed.
const stepsDone = computed(() => steps.value.indexOf(lastStep.value) + 1)
</script>

<template>
  <p>{{ lastStep.label }} at {{ task[lastStep.key] }}</p>
  <UProgress :model-value="stepsDone" :max="steps.length" />
</template>
