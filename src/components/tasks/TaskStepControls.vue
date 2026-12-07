<script setup>
import { computed, ref } from 'vue'
import { useTasksStore } from '../../stores/tasks'
import { TASK_STATUSES } from '../../constants/taskStatuses'
import { lastRecordedStep } from '../../utils/taskProgress'
import TaskRemarks from './TaskRemarks.vue'

// The task's smaller buttons (Next step is TaskNextStepButton, Cancel task
// is TaskCancelButton):
// - Previous step: clears the time of the last recorded step (never Assigned).
// - Remarks: opens a popup with the remarks field and its Apply button.
// A cancelled task can't be changed here. A completed one (Close task
// recorded) can only go back a step, which makes it active again.
const props = defineProps({
  task: { type: Object, required: true },
})

const tasksStore = useTasksStore()

const canStepBack = computed(
  () => props.task.status !== TASK_STATUSES.CANCELLED && lastRecordedStep(props.task)?.key !== 'assigned',
)

// Whether the remarks popup is open.
const editingRemarks = ref(false)
</script>

<template>
  <div class="space-y-2">
    <p class="text-sm text-muted">Actions</p>
    <!-- Two equal columns; block makes each button fill its column.
         flex-col puts each button's name under its icon: a left arrow (mirrors
         Next step's right arrow) and a pen for the remarks. -->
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
      <!-- Remarks popup; it closes once the remarks are saved. Its content is
           created each time it opens, so the field starts from the saved text. -->
      <UModal v-model:open="editingRemarks" title="Remarks">
        <UButton
          icon="i-lucide-notebook-pen"
          label="Remarks"
          variant="soft"
          color="neutral"
          size="xl"
          block
          class="flex-col"
        />
        <template #body>
          <TaskRemarks :task="task" @saved="editingRemarks = false" />
        </template>
      </UModal>
    </div>
  </div>
</template>
