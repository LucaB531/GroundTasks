import { defineStore } from 'pinia'
import { ref } from 'vue'

// Up to two active tasks (see MAX_ACTIVE_TASKS) and which one is in focus.
export const useActiveTasksStore = defineStore('activeTasks', () => {
  const focusedTaskId = ref(null)

  return { focusedTaskId }
})
