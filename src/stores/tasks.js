import { defineStore } from 'pinia'
import { ref } from 'vue'

// All tasks of the current and pending days.
// Actions (create / update / cancel / delete) will write through the db/ layer.
export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref([])

  return { tasks }
})
