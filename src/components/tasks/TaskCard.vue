<script setup>
import { computed } from 'vue'
import { TASK_STATUSES } from '../../constants/taskStatuses'
import { lastRecordedStep } from '../../utils/taskProgress'
import TaskStopwatch from './TaskStopwatch.vue'
import TaskCardActions from './TaskCardActions.vue'
import TaskCancelButton from './TaskCancelButton.vue'
import TaskDetailsButton from './TaskDetailsButton.vue'

// One task on the list, as a Nuxt UI card.
// - Header: the stand, the task type's plane icon and the airport code ("-"
//   when empty) on the left, the icon opening a popup to edit those two; the
//   cancel X on the right.
// - Body: the stopwatch on the left and the last recorded step's time on the
//   right ("Assigned at" below it for a new task); under them, Previous on the
//   left, Edit in the middle and Next on the right, sitting in from the card
//   border. Then a progress bar running to the card's side and bottom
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
  <!-- Titillium Web on the whole card, after the reference broadcast graphic; divide-y-2 and divide-red-500 make the line under the header 2px and red (replacing Nuxt UI's 1px divide-default). -->
  <UCard class="font-['Titillium_Web'] divide-y-2 divide-red-500">
    <template #header>
      <div class="flex items-center justify-between">
        <!-- Stand, plane icon and airport code side by side, four sizes up from the body text; stand and icon one size smaller than the airport code. -->
        <div class="flex items-center gap-4 self-stretch text-3xl">
          <!-- Stand on a darker block, like the position number in the reference: the negative margins cancel the header's padding (p-4 sm:px-6), so the block reaches the card's top, left and bottom edges of the header. -->
          <p class="-my-4 -ml-4 flex items-center self-stretch bg-neutral-950 px-4 text-2xl font-bold sm:-ml-6 sm:px-6">{{ task.stand ?? '-' }}</p>
          <TaskDetailsButton :task="task" />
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
          <p class="text-4xl">{{ task[lastStep.key] }}</p>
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
