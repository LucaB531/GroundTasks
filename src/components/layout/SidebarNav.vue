<script setup>
import { computed } from 'vue'
import { useTasksStore } from '../../stores/tasks'
import { taskName } from '../../utils/taskName'
import { TASK_TYPES } from '../../constants/taskTypes'

// Main navigation in the sidebar. "Active Tasks" is not a page: it only opens
// a sub-menu listing every task not yet completed or cancelled.
const tasksStore = useTasksStore()

const TASK_TYPE_ICON = {
  [TASK_TYPES.DEPARTURE]: 'i-lucide-plane-takeoff',
  [TASK_TYPES.ARRIVAL]: 'i-lucide-plane-landing',
}

const activeTaskItems = computed(() =>
  tasksStore.activeTasks.map((task) => ({
    label: taskName(task),
    icon: TASK_TYPE_ICON[task.type],
    to: { name: 'task', params: { id: String(task.id) } },
  })),
)

const items = computed(() => [
  { label: 'New Task', icon: 'i-lucide-plus', to: { name: 'new-task' } },
  {
    label: 'Active Tasks',
    icon: 'i-lucide-list-todo',
    defaultOpen: true,
    // Always show the sub-menu: a disabled placeholder when nothing is active.
    children: activeTaskItems.value.length
      ? activeTaskItems.value
      : [{ label: 'No Active Tasks', disabled: true }],
  },
  { label: 'Completed Tasks', icon: 'i-lucide-circle-check', to: { name: 'completed-tasks' } },
  { label: 'Export', icon: 'i-lucide-download', to: { name: 'export' } },
])
</script>

<template>
  <!-- Larger tap targets than the default, for use on a phone. -->
  <UNavigationMenu
    :items="items"
    orientation="vertical"
    :ui="{
      list: 'space-y-2',
      childList: 'space-y-2 mt-2',
      link: 'py-3 text-lg',
      linkLeadingIcon: 'size-6',
    }"
  />
</template>
