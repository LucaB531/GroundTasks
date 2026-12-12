<script setup>
import { computed } from 'vue'
import { useTasksStore } from '../../stores/tasks'
import TaskCard from './TaskCard.vue'

// Tasks as cards: active ones on top, then completed and cancelled ones.
// - tasks: the tasks to show; every task (Tasks view) when not given.
// - readonly: cards that only show the task (Export view).
// - emptyTitle: plain centred text shown when there are no tasks; without it
//   (Tasks view) nothing is shown.
const props = defineProps({
  tasks: { type: Array, default: null },
  readonly: { type: Boolean, default: false },
  emptyTitle: { type: String, default: '' },
})

const tasksStore = useTasksStore()
const shownTasks = computed(() => props.tasks ?? tasksStore.sortedTasks)
</script>

<template>
  <div v-if="shownTasks.length" class="space-y-4">
    <TaskCard v-for="task in shownTasks" :key="task.id" :task="task" :readonly="readonly" />
  </div>
  <p v-else-if="emptyTitle" class="text-center text-sm text-muted">{{ emptyTitle }}</p>
</template>
