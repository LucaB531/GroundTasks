<script setup>
import { computed } from 'vue'
import { useTasksStore } from '../stores/tasks'
import { taskName } from '../utils/taskName'
import { TASK_TYPE_LABEL } from '../constants/taskTypes'
import TaskStepControls from '../components/tasks/TaskStepControls.vue'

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
    <h1 class="text-center text-2xl font-bold">Current Task</h1>
    <template v-if="task">
      <h3 class="text-center">{{ TASK_TYPE_LABEL[task.type] }} - {{ taskName(task) }}</h3>
      <TaskStepControls :task="task" />
    </template>
  </section>
</template>
