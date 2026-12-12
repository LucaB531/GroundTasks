<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { STEP_ICON } from '../../constants/taskSteps'
import { useTasksStore } from '../../stores/tasks'
import { lastRecordedStep, nextStep } from '../../utils/taskProgress'
import { SPLIT_MS } from '../../utils/taskStopwatch'
import TaskRemarksButton from './TaskRemarksButton.vue'

// The task card's footer, shown only while the task is active: three equal
// buttons on one row, each an icon with a small label under it.
// - Previous step (left): clears the time of the last recorded step (never
//   Assigned, so it's disabled on a new task).
// - Remarks (middle): opens the remarks popup (TaskRemarksButton).
// - Next step (right): records the current time for the next step; its icon
//   and label are that step's, e.g. the parking sign and "On stand". Once
//   pressed, the icon pops to a purple check for SPLIT_MS (as long as the
//   stopwatch shows the split), with the pressed step's label still under
//   it, then to the following step's icon and label; taps in
//   that time are ignored, so a double tap can't skip a step. "Task
//   complete" completes the task, which hides the footer.
const props = defineProps({
  task: { type: Object, required: true },
})

const tasksStore = useTasksStore()

const upcoming = computed(() => nextStep(props.task))
const canStepBack = computed(() => lastRecordedStep(props.task)?.key !== 'assigned')

// The step just recorded, while its check is showing; null otherwise.
const confirmed = ref(null)
let confirmTimer = null

function clearConfirmed() {
  clearTimeout(confirmTimer)
  confirmed.value = null
}

// The check is purple (purple-600, COLORS.md), like the stopwatch's split;
// the label keeps the pressed step's name until the check is gone.
const nextIcon = computed(() => (confirmed.value ? 'i-lucide-check' : upcoming.value && STEP_ICON[upcoming.value.key]))
const nextIconClass = computed(() => confirmed.value && 'text-purple-600')
const nextLabel = computed(() => (confirmed.value ?? upcoming.value)?.label)

// Returns the save, so loading-auto still covers it.
async function advance() {
  if (confirmed.value || !upcoming.value) return
  clearTimeout(confirmTimer)
  confirmed.value = upcoming.value
  confirmTimer = setTimeout(clearConfirmed, SPLIT_MS)
  try {
    await tasksStore.advanceStep(props.task.id)
  } catch (error) {
    clearConfirmed()
    throw error
  }
}

// Previous step drops the check at once, as the stopwatch drops its split.
function stepBack() {
  clearConfirmed()
  return tasksStore.stepBack(props.task.id)
}

onBeforeUnmount(() => clearTimeout(confirmTimer))

// Icon above the label, centered, filling its third of the row.
const buttonUi = { base: 'w-full flex-col justify-center gap-1', label: 'text-xs' }
</script>

<template>
  <div class="grid grid-cols-3 gap-2">
    <UButton
      icon="i-lucide-undo-2"
      label="Previous step"
      :disabled="!canStepBack"
      variant="ghost"
      color="neutral"
      :ui="buttonUi"
      loading-auto
      @click="stepBack"
    />
    <TaskRemarksButton :task="task" :ui="buttonUi" />
    <UButton
      :label="nextLabel"
      :aria-label="nextLabel && `Next step: ${nextLabel}`"
      :disabled="!upcoming"
      variant="ghost"
      color="neutral"
      :ui="buttonUi"
      loading-auto
      @click="advance"
    >
      <!-- The icon in the usual leading spot; each new one (the check, then the next step's) scales up from half size while fading in. -->
      <template #leading="{ ui }">
        <Transition
          mode="out-in"
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="scale-50 opacity-0"
          leave-active-class="transition duration-100 ease-in"
          leave-to-class="opacity-0"
        >
          <UIcon v-if="nextIcon" :key="nextIcon" :name="nextIcon" :class="ui.leadingIcon({ class: nextIconClass })" />
        </Transition>
      </template>
    </UButton>
  </div>
</template>
