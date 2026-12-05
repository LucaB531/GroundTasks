<script setup>
import { computed } from 'vue'
import { useTasksStore } from '../../stores/tasks'
import { taskName } from '../../utils/taskName'

// Main navigation in the sidebar. "Active Tasks" is not a page: it only opens
// a sub-menu listing every task not yet completed or cancelled.
const tasksStore = useTasksStore()

const activeTaskItems = computed(() =>
  tasksStore.activeTasks.map((task) => ({
    label: taskName(task),
    to: { name: 'task', params: { id: String(task.id) } },
  })),
)

const items = computed(() => [
  { label: 'New Task', to: { name: 'new-task' } },
  {
    label: 'Active Tasks',
    defaultOpen: true,
    // Always show the sub-menu: a disabled placeholder when nothing is active.
    children: activeTaskItems.value.length
      ? activeTaskItems.value
      : [{ label: 'No Active Tasks', disabled: true }],
  },
  { label: 'Completed Tasks', to: { name: 'completed-tasks' } },
  { label: 'Export', to: { name: 'export' } },
])
</script>

<template>
  <UNavigationMenu :items="items" orientation="vertical" />
</template>
