<script setup>
import { computed } from 'vue'
import { TASK_TYPE_ICON } from '../../constants/taskTypes'
import { TASK_STATUSES } from '../../constants/taskStatuses'
import { lastRecordedStep } from '../../utils/taskProgress'
import TaskStopwatch from './TaskStopwatch.vue'
import TaskCardActions from './TaskCardActions.vue'
import TaskCancelButton from './TaskCancelButton.vue'

// One task on the list, as a Nuxt UI card.
// - Header: the stand, the task type's plane icon and the airport code ("-"
//   when empty) on the left; the cancel X on the right.
// - Body: the stopwatch on the left and the last recorded step's time on the
//   right ("Assigned at" below it for a new task); under them, Previous on the
//   left, Edit in the middle and Next on the right; both rows sit in from the
//   card border. Then a progress bar running to the card's side and bottom
//   edges, from 0 to 3 by phase of the last recorded step. No footer.
const props = defineProps({
  task: { type: Object, required: true },
})

const lastStep = computed(() => lastRecordedStep(props.task))
// The progress bar always runs 0 to 3, by phase rather than by step, so both
// task types fill it the same way: 0 Assigned, 1 on the way or on stand,
// 2 working (started or complete), 3 Available again (task complete).
const PROGRESS_MAX = 3
const PROGRESS_BY_STEP = { assigned: 0, taken: 1, onStand: 1, workStart: 2, workComplete: 2, available: 3 }
const progress = computed(() => PROGRESS_BY_STEP[lastStep.value.key])

// The bar's fill: violet while the task is active, green once complete, amber
// once cancelled.
const PROGRESS_FILL = {
  [TASK_STATUSES.ACTIVE]: 'bg-violet-700',
  [TASK_STATUSES.COMPLETED]: 'bg-green-600',
  [TASK_STATUSES.CANCELLED]: 'bg-amber-300',
}
const progressUi = computed(() => ({ indicator: PROGRESS_FILL[props.task.status] }))
</script>

<template>
  <!-- Titillium Web on the whole card, after the reference broadcast graphic. -->
  <UCard class="font-['Titillium_Web']">
    <template #header>
      <div class="flex items-center justify-between">
        <!-- Stand, plane icon and airport code side by side, four sizes up from the body text. -->
        <div class="flex items-center gap-4 text-3xl">
          <p class="font-bold">{{ task.stand ?? '-' }}</p>
          <UIcon :name="TASK_TYPE_ICON[task.type]" />
          <p class="font-bold">{{ task.airport ?? '-' }}</p>
        </div>
        <TaskCancelButton :task="task" />
      </div>
    </template>

    <div class="space-y-4">
      <!-- Stopwatch on the left, last step on the right, out to the card body's padding so the hour format fits on a phone; py-2 gives it room above and below. -->
      <div class="flex items-center justify-between py-2">
        <TaskStopwatch :task="task" />
        <div class="text-center">
          <p class="text-5xl">{{ task[lastStep.key] }}</p>
          <p class="text-base text-muted">{{ lastStep.label }} at</p>
        </div>
      </div>
      <!-- mb-0 overrides space-y-4 to bring the progress bar closer. -->
      <TaskCardActions :task="task" class="mb-0 px-8" />
      <!-- Edge to edge and down to the bottom border: the negative margins cancel the card body's padding (p-4 sm:p-6). -->
      <UProgress :model-value="progress" :max="PROGRESS_MAX" :ui="progressUi" size="lg" class="-mx-4 -mb-4 w-auto sm:-mx-6 sm:-mb-6" />
    </div>
  </UCard>
</template>
