import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { TASK_STATUSES } from '../constants/taskStatuses'
import { addTask, getAllTasks } from '../db/tasksRepository'
import { toDateString, toTimeString } from '../utils/dateTime'

// All tasks of the current and pending days, kept in step with IndexedDB:
// every action writes through the db/ layer, then updates the list here.
export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref([])

  // Tasks still in progress (neither completed nor cancelled).
  const activeTasks = computed(() => tasks.value.filter((task) => task.status === TASK_STATUSES.ACTIVE))

  // Reads every stored task. Called once when the app starts.
  async function loadTasks() {
    tasks.value = await getAllTasks()
  }

  // Creates an active task assigned now. `details` holds the form fields
  // (flightNumber, airport, stand); an empty field is stored as null.
  async function createTask(type, details) {
    const now = new Date()
    const task = await addTask({
      type,
      status: TASK_STATUSES.ACTIVE,
      date: toDateString(now),
      flightNumber: details.flightNumber || null,
      airport: details.airport || null,
      stand: details.stand || null,
      assigned: toTimeString(now),
    })
    tasks.value.push(task)
    return task
  }

  return { tasks, activeTasks, loadTasks, createTask }
})
