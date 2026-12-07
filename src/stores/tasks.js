import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { TASK_STATUSES } from '../constants/taskStatuses'
import { addTask, getAllTasks, updateTask as updateStoredTask } from '../db/tasksRepository'
import { newTask } from '../db/models'
import { toDateString, toTimeString } from '../utils/dateTime'
import { lastRecordedStep, nextStep } from '../utils/taskProgress'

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
  // (flightNumber, airport, stand); newTask stores an empty one as null.
  async function createTask(type, details) {
    const now = new Date()
    const task = await addTask(
      newTask({
        ...details,
        type,
        status: TASK_STATUSES.ACTIVE,
        date: toDateString(now),
        assigned: toTimeString(now),
        assignedAt: now.getTime(),
      }),
    )
    tasks.value.push(task)
    return task
  }

  // Saves some fields of a task, then replaces it in the list.
  async function updateTask(id, changes) {
    const updated = await updateStoredTask(id, changes)
    const index = tasks.value.findIndex((task) => task.id === id)
    if (index !== -1) tasks.value[index] = updated
    return updated
  }

  // Records the current time for a step (taken, onStand, workStart,
  // workComplete, available). "Available again" also completes the task and
  // stops its stopwatch.
  function recordStep(id, stepKey) {
    const now = new Date()
    const changes = { [stepKey]: toTimeString(now) }
    if (stepKey === 'available') {
      changes.status = TASK_STATUSES.COMPLETED
      changes.endedAt = now.getTime()
    }
    return updateTask(id, changes)
  }

  // Records the current time for the step after the last recorded one.
  // Does nothing once the flow is finished.
  function advanceStep(id) {
    const step = nextStep(findTask(id))
    if (step) return recordStep(id, step.key)
  }

  // Clears the time of the last recorded step, going back one step. Assigned
  // is never cleared. Clearing "Available again" makes the task active again,
  // and its stopwatch runs again.
  function stepBack(id) {
    const step = lastRecordedStep(findTask(id))
    if (!step || step.key === 'assigned') return
    const changes = { [step.key]: null }
    if (step.key === 'available') {
      changes.status = TASK_STATUSES.ACTIVE
      changes.endedAt = null
    }
    return updateTask(id, changes)
  }

  // Cancels the task and stops its stopwatch. Its data is kept and it still
  // appears in the report.
  function cancelTask(id) {
    return updateTask(id, { status: TASK_STATUSES.CANCELLED, endedAt: Date.now() })
  }

  // Saves the remarks text; an empty text is stored as null.
  function saveRemarks(id, text) {
    return updateTask(id, { remarks: text.trim() || null })
  }

  function findTask(id) {
    return tasks.value.find((task) => task.id === id)
  }

  return { tasks, activeTasks, loadTasks, createTask, recordStep, advanceStep, stepBack, cancelTask, saveRemarks }
})
