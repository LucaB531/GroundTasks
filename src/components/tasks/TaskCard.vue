<script setup>
import { computed } from 'vue'
import { TASK_TYPE_ICON } from '../../constants/taskTypes'
import { TASK_STEPS } from '../../constants/taskSteps'
import { lastRecordedStep } from '../../utils/taskProgress'
import TaskStopwatch from './TaskStopwatch.vue'
import TaskCardActions from './TaskCardActions.vue'
import TaskCancelButton from './TaskCancelButton.vue'

// One task on the list, as a Nuxt UI card.
// - Header: the stand, the task type's plane icon and the airport code ("-"
//   when empty) on the left; the cancel X on the right.
// - Body: the stopwatch and the last recorded step ("Assigned at" for a new
//   task, its time below), evenly spaced; under them, the Previous, Edit and
//   Next buttons, also evenly spaced; then a progress bar with one unit per
//   step, filled up to the last recorded one. No footer.
const props = defineProps({
  task: { type: Object, required: true },
})

const lastStep = computed(() => lastRecordedStep(props.task))
const steps = computed(() => TASK_STEPS[props.task.type])

// Steps done, counting Assigned: 1 for a new task, all of them once closed.
const stepsDone = computed(() => steps.value.indexOf(lastStep.value) + 1)
</script>

<template>
  <UCard>
    <template #header>
      <div class="flex items-center justify-between">
        <!-- Stand, plane icon and airport code side by side. -->
        <div class="flex items-center gap-4">
          <p>{{ task.stand ?? '-' }}</p>
          <UIcon :name="TASK_TYPE_ICON[task.type]" />
          <p>{{ task.airport ?? '-' }}</p>
        </div>
        <TaskCancelButton :task="task" />
      </div>
    </template>

    <div class="space-y-4">
      <!-- Stopwatch and last step with equal space between them and the card edges. -->
      <div class="flex items-center justify-evenly">
        <TaskStopwatch :task="task" />
        <div class="text-right">
          <p class="text-sm text-muted">{{ lastStep.label }} at</p>
          <p>{{ task[lastStep.key] }}</p>
        </div>
      </div>
      <TaskCardActions :task="task" />
      <UProgress :model-value="stepsDone" :max="steps.length" />
    </div>
  </UCard>
</template>
