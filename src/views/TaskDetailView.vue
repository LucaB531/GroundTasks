<script setup>
import { computed } from 'vue'
import { useTasksStore } from '../stores/tasks'
import { taskName } from '../utils/taskName'
import { TASK_TYPE_ICON } from '../constants/taskTypes'
import TaskStepControls from '../components/tasks/TaskStepControls.vue'
import TaskStopwatch from '../components/tasks/TaskStopwatch.vue'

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
      <!-- Flex row: icons are blocks by default, which would put the icon on its own line.
           text-4xl also sizes the icon, which is 1em. -->
      <h3 class="flex items-center justify-end gap-2 text-4xl">
        <UIcon :name="TASK_TYPE_ICON[task.type]" />
        {{ taskName(task) }}
      </h3>
      <TaskStopwatch :task="task" />
      <TaskStepControls :task="task" />
    </template>
  </section>
</template>
