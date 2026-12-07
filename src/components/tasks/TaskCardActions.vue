<script setup>
import { computed } from 'vue'
import { useTasksStore } from '../../stores/tasks'
import { TASK_STATUSES } from '../../constants/taskStatuses'
import { lastRecordedStep, nextStep } from '../../utils/taskProgress'

// The task card's step buttons, icons only, default Nuxt UI style
// (cancelling is TaskCancelButton, in the card's header):
// - Previous step (left arrow): clears the time of the last recorded step
//   (never Assigned). On a completed task it makes the task active again.
// - Next step (right arrow): records the current time for the next step.
// A cancelled task can't be changed. aria-labels keep the names for screen readers.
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
  <!-- Previous on the left, Edit in the middle, Next on the right. -->
  <div class="flex justify-between">
    <UButton
      icon="i-lucide-arrow-left"
      aria-label="Previous step"
      :disabled="!canStepBack"
      variant="ghost"
      loading-auto
      @click="tasksStore.stepBack(task.id)"
    />
    <!-- Edit task: placement only for now, it does nothing yet. -->
    <UButton icon="i-lucide-pencil" aria-label="Edit task" variant="ghost" />
    <UButton
      icon="i-lucide-arrow-right"
      aria-label="Next step"
      :disabled="!canAdvance"
      variant="ghost"
      loading-auto
      @click="tasksStore.advanceStep(task.id)"
    />
  </div>
</template>
