<script setup>
import { computed, ref } from 'vue'
import { useTasksStore } from '../../stores/tasks'
import { TASK_STATUSES } from '../../constants/taskStatuses'
import { lastRecordedStep } from '../../utils/taskProgress'
import TaskEditForm from './TaskEditForm.vue'

// The task's smaller buttons (Next step is TaskNextStepButton, Cancel task
// is TaskCancelButton):
// - Previous step: clears the time of the last recorded step (never Assigned).
// - Edit Task: opens a popup with every field of the task (see TaskEditForm).
// A cancelled task can't be changed here. A completed one (Close task
// recorded) can only go back a step, which makes it active again.
const props = defineProps({
  task: { type: Object, required: true },
})

const tasksStore = useTasksStore()

const canStepBack = computed(
  () => props.task.status !== TASK_STATUSES.CANCELLED && lastRecordedStep(props.task)?.key !== 'assigned',
)

// Whether the edit popup is open.
const editing = ref(false)
</script>

<template>
  <div class="space-y-2">
    <p class="text-sm text-muted">Actions</p>
    <!-- Two equal columns; block makes each button fill its column.
         flex-col puts each button's name under its icon: a left arrow (mirrors
         Next step's right arrow) and a pencil for editing. -->
    <div class="grid grid-cols-2 gap-4">
      <UButton
        icon="i-lucide-arrow-left"
        label="Previous"
        aria-label="Previous step"
        variant="soft"
        color="neutral"
        size="xl"
        block
        class="flex-col"
        :disabled="!canStepBack"
        loading-auto
        @click="tasksStore.stepBack(task.id)"
      />
      <!-- Edit popup; it closes once the changes are saved. Its content is
           created each time it opens, so the form starts from the saved values. -->
      <UModal v-model:open="editing" title="Edit task">
        <UButton
          icon="i-lucide-pencil"
          label="Edit Task"
          variant="soft"
          color="neutral"
          size="xl"
          block
          class="flex-col"
        />
        <template #body>
          <TaskEditForm :task="task" @saved="editing = false" />
        </template>
      </UModal>
    </div>
  </div>
</template>
