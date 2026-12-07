<script setup>
import { computed } from 'vue'
import { useTasksStore } from '../stores/tasks'
import { taskName } from '../utils/taskName'
import { TASK_TYPE_LABEL } from '../constants/taskTypes'
import TaskTimeline from '../components/tasks/TaskTimeline.vue'
import TaskStepControls from '../components/tasks/TaskStepControls.vue'
import TaskRemarks from '../components/tasks/TaskRemarks.vue'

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
  <!-- Stretches to the bottom of the screen, so the step buttons can fill the height. -->
  <section class="flex flex-1 flex-col space-y-4">
    <h1 class="text-center text-2xl font-bold">Current Task</h1>
    <template v-if="task">
      <h3 class="text-center">{{ TASK_TYPE_LABEL[task.type] }} - {{ taskName(task) }}</h3>
      <!-- Left half: the timeline; right half: the step buttons. Both fill the height. -->
      <div class="flex flex-1 gap-4">
        <!-- flex-1 on both: the two halves share the width equally. -->
        <TaskTimeline :task="task" class="flex-1" />
        <TaskStepControls :task="task" class="flex-1" />
      </div>
      <!-- Keyed by task: opening another task starts with its own saved remarks. -->
      <TaskRemarks :key="task.id" :task="task" />
    </template>
  </section>
</template>
