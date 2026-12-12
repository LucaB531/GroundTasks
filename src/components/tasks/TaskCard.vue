<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { TASK_STATUSES } from '../../constants/taskStatuses'
import { TASK_TYPE_ICON, TASK_TYPES } from '../../constants/taskTypes'
import { TASK_STEPS } from '../../constants/taskSteps'
import { lastRecordedStep } from '../../utils/taskProgress'
import { SPLIT_MS } from '../../utils/taskStopwatch'
import TaskStopwatch from './TaskStopwatch.vue'
import TaskCancelButton from './TaskCancelButton.vue'
import TaskCardActions from './TaskCardActions.vue'
import TaskDetailsButton from './TaskDetailsButton.vue'
import TaskStepIcons from './TaskStepIcons.vue'
import TaskCardSummary from './TaskCardSummary.vue'
import TaskDeleteButton from './TaskDeleteButton.vue'

// One task on the list, as a Nuxt UI card.
// - Header: the stand, the task type's plane icon and the airport code ("-"
//   when empty) on the left, the icon opening a popup to edit those two; the
//   cancel X on the right while the task is active. A completed or cancelled
//   task shows a chevron there instead, which opens and closes the body.
// - Body (always open while active; closed at first once finished): the stopwatch on the left and the last recorded step's time on the
//   right ("Assigned at" below it for a new task). Then a row of step icons
//   (TaskStepIcons) and a progress bar running to the card's side and bottom
//   edges, one step further with each recorded step.
// - Footer: Previous step, Remarks and Next step (TaskCardActions) while the
//   task is active; once it's finished, every step's time and the remarks
//   (TaskCardSummary) and a Delete task button under them (TaskDeleteButton),
//   opening and closing with the body.
// - readonly (Export view): only shows the task. No edit popup, cancel X,
//   step buttons or Delete task; the chevron still opens a finished task.
const props = defineProps({
  task: { type: Object, required: true },
  readonly: { type: Boolean, default: false },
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

// Whether a finished task's body is open. Closed every time the list loads
// (not saved), and ignored while the task is active.
const expanded = ref(false)

// Pressing Task complete keeps the body open for SPLIT_MS, while the
// stopwatch shows the task's total time, then closes it.
const closingSoon = ref(false)
let closeTimer = null
watch(
  () => props.task.status,
  (status, previousStatus) => {
    if (previousStatus !== TASK_STATUSES.ACTIVE || status !== TASK_STATUSES.COMPLETED) return
    closingSoon.value = true
    clearTimeout(closeTimer)
    closeTimer = setTimeout(() => (closingSoon.value = false), SPLIT_MS)
  },
)
onBeforeUnmount(() => clearTimeout(closeTimer))

const bodyOpen = computed(() => isActive.value || expanded.value || closingSoon.value)

// The bar's fill and the reached step icons, from COLORS.md: purple
// (purple-600) while the task is active, green (green-600) once it's complete,
// yellow (yellow-300) once it's cancelled.
const PROGRESS_COLOR = {
  [TASK_STATUSES.ACTIVE]: { bar: 'bg-purple-600', icon: 'text-purple-600' },
  [TASK_STATUSES.COMPLETED]: { bar: 'bg-green-600', icon: 'text-green-600' },
  [TASK_STATUSES.CANCELLED]: { bar: 'bg-yellow-300', icon: 'text-yellow-300' },
}
const progressColor = computed(() => PROGRESS_COLOR[props.task.status])
const progressUi = computed(() => ({ indicator: progressColor.value?.bar }))

// Header: py-2 instead of Nuxt UI's p-4 makes it shorter (the side padding
// stays); a 3px line under it, orange (amber-500) for a departure and teal
// (teal-500) for an arrival, from COLORS.md. The line above the footer keeps
// its default 1px.
const HEADER_LINE = {
  [TASK_TYPES.DEPARTURE]: 'border-amber-500',
  [TASK_TYPES.ARRIVAL]: 'border-teal-500',
}
// The body's padding moves inside the collapsible part, so a closed body
// takes no space at all.
const cardUi = computed(() => ({
  header: `border-b-3 py-2 ${HEADER_LINE[props.task.type]}`,
  body: 'p-0 sm:p-0',
}))
</script>

<template>
  <!-- Titillium Web on the whole card, after the reference broadcast graphic. -->
  <UCard class="font-['Titillium_Web']" :ui="cardUi">
    <template #header>
      <div class="flex items-center justify-between">
        <!-- Stand, plane icon and airport code side by side, four sizes up from the body text; stand and airport code the same size, icon one size smaller. -->
        <div class="flex items-center gap-4 self-stretch text-3xl">
          <!-- Stand on a darker block, like the position number in the reference: the negative margins cancel the header's padding (py-2, px-4 sm:px-6), so the block reaches the card's top, left and bottom edges of the header. -->
          <p class="-my-2 -ml-4 flex items-center self-stretch bg-neutral-950 px-4 font-bold sm:-ml-6 sm:px-6">{{ task.stand ?? '-' }}</p>
          <TaskDetailsButton v-if="!readonly" :task="task" />
          <!-- Read-only: the same grey plane, not a button. -->
          <UIcon v-else :name="TASK_TYPE_ICON[task.type]" class="text-2xl text-neutral-400" />
          <p class="font-bold">{{ task.airport ?? '-' }}</p>
        </div>
        <template v-if="isActive">
          <TaskCancelButton v-if="!readonly" :task="task" />
        </template>
        <!-- Opens and closes the body; round like the X, ghost (no background), in the plain neutral colors. -->
        <UButton
          v-else
          :icon="expanded ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
          :aria-label="expanded ? 'Hide details' : 'Show details'"
          :aria-expanded="expanded"
          color="neutral"
          variant="ghost"
          class="rounded-full"
          @click="expanded = !expanded"
        />
      </div>
    </template>

    <!-- Nuxt UI's collapsible slides the body open and closed; the padding is here instead of on the card body (p-4 sm:p-6). -->
    <UCollapsible :open="bodyOpen">
      <template #content>
        <div class="space-y-4 p-4 sm:p-6">
          <!-- Stopwatch on the left, last step on the right, out to the card body's padding so the hour format fits on a phone; py-2 gives it room above and below; gap-3 keeps at least 12px between the two when the last step's label wraps. -->
          <div class="flex items-center justify-between gap-3 py-2">
            <TaskStopwatch :task="task" />
            <div class="text-center">
              <!-- HH:MM:SS at text-2xl: the largest size that still fits beside an hour-long stopwatch on a phone; tabular-nums keeps the digits evenly wide. -->
              <p class="text-2xl tabular-nums">{{ task[lastStep.key] }}</p>
              <p class="text-xs text-muted">{{ lastStep.label }} at</p>
            </div>
          </div>
          <!-- Step icons over the bar's five sections: same edge-to-edge width as the bar, so each icon sits over its section; mb-1.5 overrides space-y-4 to sit them just above the bar. -->
          <TaskStepIcons :task="task" :progress="progress" :reached-class="progressColor?.icon" class="-mx-4 mb-1.5 sm:-mx-6" />
          <!-- Edge to edge and down to the bottom border: the negative margins cancel the card body's padding (p-4 sm:p-6). -->
          <UProgress :model-value="progress" :max="progressMax" :ui="progressUi" size="md" class="-mx-4 -mb-4 w-auto sm:-mx-6 sm:-mb-6" />
        </div>
        <!-- A finished task's footer, inside the collapsible part so it opens and closes with the body; the line and padding match the card footer's (border-default, p-4 sm:px-6). -->
        <div v-if="!isActive" class="space-y-4 border-t border-default p-4 sm:px-6">
          <TaskCardSummary :task="task" />
          <TaskDeleteButton v-if="!readonly" :task="task" />
        </div>
      </template>
    </UCollapsible>

    <template v-if="isActive && !readonly" #footer>
      <TaskCardActions :task="task" />
    </template>
  </UCard>
</template>
