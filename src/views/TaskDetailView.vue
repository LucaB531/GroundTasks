<script setup>
import { computed } from 'vue'
import { useTasksStore } from '../stores/tasks'
import { TASK_TYPE_ICON, TASK_TYPE_LABEL } from '../constants/taskTypes'
import TaskStepControls from '../components/tasks/TaskStepControls.vue'
import TaskStopwatch from '../components/tasks/TaskStopwatch.vue'
import TaskStepProgress from '../components/tasks/TaskStepProgress.vue'
import TaskNextStepButton from '../components/tasks/TaskNextStepButton.vue'
import TaskCancelButton from '../components/tasks/TaskCancelButton.vue'

// Placeholder: a single task with its step buttons.
const props = defineProps({
  id: { type: String, required: true },
})

const tasksStore = useTasksStore()

// The task shown, found by its database id. Undefined while the tasks are
// still loading, or if no task has this id.
const task = computed(() => tasksStore.tasks.find((t) => t.id === Number(props.id)))
</script>

<template>
  <section class="space-y-4">
    <template v-if="task">
      <!-- Small card in three equal parts: type icon, airport, stand ("-" when
           empty), each under a small label (the type's is Departure or Arrival). -->
      <UCard>
        <div class="grid grid-cols-3 items-center text-center">
          <div>
            <p class="text-sm text-muted">{{ TASK_TYPE_LABEL[task.type] }}</p>
            <!-- A box as tall as a line of the values beside it (h-10, 40px), with the
                 icon centred in it, so the labels line up whatever the icon's size. -->
            <div class="flex h-10 items-center justify-center">
              <UIcon :name="TASK_TYPE_ICON[task.type]" class="size-8" />
            </div>
          </div>
          <div>
            <p class="text-sm text-muted">Airport</p>
            <h3 class="text-4xl">{{ task.airport ?? '-' }}</h3>
          </div>
          <div>
            <p class="text-sm text-muted">Stand</p>
            <p class="text-4xl">{{ task.stand ?? '-' }}</p>
          </div>
        </div>
      </UCard>
      <!-- Main card: everything else. -->
      <UCard>
        <div class="space-y-4">
          <!-- One row: the stopwatch on the left, the small cancel X on the right. -->
          <div class="flex items-center justify-between">
            <TaskStopwatch :task="task" />
            <TaskCancelButton :task="task" />
          </div>
          <USeparator />
          <TaskNextStepButton :task="task" />
          <USeparator />
          <TaskStepProgress :task="task" />
          <USeparator />
          <TaskStepControls :task="task" />
        </div>
      </UCard>
    </template>
  </section>
</template>
