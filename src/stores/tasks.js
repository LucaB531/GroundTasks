import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { TASK_STATUSES } from '../constants/taskStatuses'

// All tasks of the current and pending days.
// Actions (create / update / cancel / delete) will write through the db/ layer.
export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref([])

  // Tasks still in progress (neither completed nor cancelled).
  const activeTasks = computed(() => tasks.value.filter((task) => task.status === TASK_STATUSES.ACTIVE))

  return { tasks, activeTasks }
})
