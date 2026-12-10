<script setup>
import { computed } from 'vue'
import { useTasksStore } from '../../stores/tasks'
import { lastRecordedStep, nextStep } from '../../utils/taskProgress'
import TaskRemarksButton from './TaskRemarksButton.vue'

// The task card's footer, shown only while the task is active: three equal
// buttons on one row, each an icon with a small label under it.
// - Previous step (left): clears the time of the last recorded step (never
//   Assigned, so it's disabled on a new task).
// - Remarks (middle): opens the remarks popup (TaskRemarksButton).
// - Next step (right): records the current time for the next step; its label
//   names that step, e.g. "On stand". "Task complete" completes the task,
//   which hides the footer.
const props = defineProps({
  task: { type: Object, required: true },
})

const tasksStore = useTasksStore()

const upcoming = computed(() => nextStep(props.task))
const canStepBack = computed(() => lastRecordedStep(props.task)?.key !== 'assigned')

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
      @click="tasksStore.stepBack(task.id)"
    />
    <TaskRemarksButton :task="task" :ui="buttonUi" />
    <UButton
      icon="i-lucide-arrow-right"
      :label="upcoming?.label"
      :aria-label="upcoming && `Next step: ${upcoming.label}`"
      :disabled="!upcoming"
      variant="ghost"
      color="neutral"
      :ui="buttonUi"
      loading-auto
      @click="tasksStore.advanceStep(task.id)"
    />
  </div>
</template>
