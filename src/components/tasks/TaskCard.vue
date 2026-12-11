<script setup>
import { computed } from 'vue'
import { TASK_STATUSES } from '../../constants/taskStatuses'
import { TASK_TYPES } from '../../constants/taskTypes'
import { TASK_STEPS } from '../../constants/taskSteps'
import { lastRecordedStep } from '../../utils/taskProgress'
import TaskStopwatch from './TaskStopwatch.vue'
import TaskCancelButton from './TaskCancelButton.vue'
import TaskCardActions from './TaskCardActions.vue'
import TaskDetailsButton from './TaskDetailsButton.vue'
import TaskStepIcons from './TaskStepIcons.vue'

// One task on the list, as a Nuxt UI card.
// - Header: the stand, the task type's plane icon and the airport code ("-"
//   when empty) on the left, the icon opening a popup to edit those two; the
//   cancel X on the right.
// - Body: the stopwatch on the left and the last recorded step's time on the
//   right ("Assigned at" below it for a new task). Then a row of step icons
//   (TaskStepIcons) and a progress bar running to the card's side and bottom
//   edges, one step further with each recorded step.
// - Footer, only while the task is active: Previous step, Remarks and Next
//   step (TaskCardActions).
const props = defineProps({
  task: { type: Object, required: true },
})

const lastStep = computed(() => lastRecordedStep(props.task))
// The progress bar moves one step at a time, by the last recorded step's
// place in the task type's flow: empty at Assigned, full at Task complete.
// Both flows have six steps, so the bar runs 0 to 5:
// - departure: En Route 1, On stand 2, Load start 3, Load complete 4;
// - arrival: On stand 1, Unload start 2, Unload complete 3, On belt 4.
const steps = computed(() => TASK_STEPS[props.task.type])
const progressMax = computed(() => steps.value.length - 1)
const progress = computed(() => steps.value.indexOf(lastStep.value))

const isActive = computed(() => props.task.status === TASK_STATUSES.ACTIVE)

// A 2px line under the header only, red for a departure and teal for an
// arrival; the line above the footer keeps Nuxt UI's default.
const HEADER_LINE = {
  [TASK_TYPES.DEPARTURE]: 'border-red-500',
  [TASK_TYPES.ARRIVAL]: 'border-teal-500',
}
const cardUi = computed(() => ({ header: `border-b-2 ${HEADER_LINE[props.task.type]}` }))
</script>

<template>
  <!-- Titillium Web on the whole card, after the reference broadcast graphic. -->
  <UCard class="font-['Titillium_Web']" :ui="cardUi">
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
      <!-- Step icons over the bar's five sections: same edge-to-edge width as the bar, so each icon sits over its section; mb-1.5 overrides space-y-4 to sit them just above the bar. -->
      <TaskStepIcons :task="task" :progress="progress" class="-mx-4 mb-1.5 sm:-mx-6" />
      <!-- Edge to edge and down to the bottom border: the negative margins cancel the card body's padding (p-4 sm:p-6). -->
      <UProgress :model-value="progress" :max="progressMax" size="md" class="-mx-4 -mb-4 w-auto sm:-mx-6 sm:-mb-6" />
    </div>

    <template v-if="isActive" #footer>
      <TaskCardActions :task="task" />
    </template>
  </UCard>
</template>
