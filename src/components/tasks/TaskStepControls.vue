<script setup>
import { computed } from 'vue'
import { useTasksStore } from '../../stores/tasks'
import { TASK_STATUSES } from '../../constants/taskStatuses'
import { lastRecordedStep, nextStep } from '../../utils/taskProgress'

// Buttons beside the timeline:
// - Next step: records the current time for the next step of the flow.
// - Previous step: clears the time of the last recorded step (never Assigned).
// - Cancel task: cancels the task, keeping its data.
// A cancelled task can't be changed here. A completed one (Close task
// recorded) can only go back a step, which makes it active again.
const props = defineProps({
  task: { type: Object, required: true },
})

const tasksStore = useTasksStore()

const isActive = computed(() => props.task.status === TASK_STATUSES.ACTIVE)
const canAdvance = computed(() => isActive.value && nextStep(props.task) !== null)
const canStepBack = computed(
  () => props.task.status !== TASK_STATUSES.CANCELLED && lastRecordedStep(props.task)?.key !== 'assigned',
)
</script>

<template>
  <!-- The full height split into 6 equal rows: Next step takes 3, Previous step 2, Cancel task 1. -->
  <div class="grid grid-rows-6 gap-4">
    <UButton
      label="Next step"
      variant="soft"
      :disabled="!canAdvance"
      loading-auto
      class="row-span-3 justify-center"
      @click="tasksStore.advanceStep(task.id)"
    />
    <UButton
      label="Previous step"
      variant="soft"
      color="neutral"
      :disabled="!canStepBack"
      loading-auto
      class="row-span-2 justify-center"
      @click="tasksStore.stepBack(task.id)"
    />
    <UButton
      label="Cancel task"
      variant="soft"
      color="error"
      :disabled="!isActive"
      loading-auto
      class="row-span-1 justify-center"
      @click="tasksStore.cancelTask(task.id)"
    />
  </div>
</template>
