import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { TASK_STATUSES } from '../constants/taskStatuses'
import {
  addTask,
  deleteFinishedTasksByDate,
  deleteTask as deleteStoredTask,
  getAllTasks,
  updateTask as updateStoredTask,
} from '../db/tasksRepository'
import { newTask } from '../db/models'
import { toDateString, toTimeString, toTimestamp } from '../utils/dateTime'
import { lastRecordedStep, nextStep } from '../utils/taskProgress'

// All tasks of the current and pending days, kept in step with IndexedDB:
// every action writes through the db/ layer, then updates the list here.
export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref([])

  // Every task, for the list: active ones first, in the order they were
  // assigned (a new task goes at the bottom of them); then completed and
  // cancelled ones, the most recently assigned first.
  const sortedTasks = computed(() => {
    const assignedMs = (task) => task.assignedAt ?? toTimestamp(task.date, task.assigned)
    const isActive = (task) => task.status === TASK_STATUSES.ACTIVE
    return [...tasks.value].sort((a, b) => {
      if (isActive(a) !== isActive(b)) return isActive(b) - isActive(a)
      return isActive(a) ? assignedMs(a) - assignedMs(b) : assignedMs(b) - assignedMs(a)
    })
  })

  // Reads every stored task. Called once when the app starts.
  async function loadTasks() {
    tasks.value = await getAllTasks()
  }

  // Creates an active task assigned now. `details` holds the new task popup's
  // fields (airport, stand); newTask stores an empty one as null.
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
  // workComplete, onBelt, available). "Task complete" also completes the task
  // and stops its stopwatch.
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
  // is never cleared. Clearing "Task complete" makes the task active again,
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

  // Deletes a completed or cancelled task for good, then drops it from the
  // list. It's gone from the report too. Its day number (DEP-1…) may be given
  // to the next task of that day and type.
  async function deleteTask(id) {
    await deleteStoredTask(id)
    tasks.value = tasks.value.filter((task) => task.id !== id)
  }

  // The tasks of one date ("YYYY-MM-DD"), in the list's order.
  function tasksForDate(date) {
    return sortedTasks.value.filter((task) => task.date === date)
  }

  // Deletes for good every completed and cancelled task of a date, after its
  // report (Export view's Clear button). Active tasks are kept.
  async function clearDay(date) {
    await deleteFinishedTasksByDate(date)
    tasks.value = tasks.value.filter((task) => task.date !== date || task.status === TASK_STATUSES.ACTIVE)
  }

  // Saves the airport code and stand from the card's header popup. An empty
  // value is stored as null; the database refuses to empty the required field.
  function editDetails(id, { airport, stand }) {
    return updateTask(id, { airport: airport || null, stand: stand || null })
  }

  // Saves the remarks from the card's footer popup; empty ones are stored as
  // null.
  function editRemarks(id, remarks) {
    return updateTask(id, { remarks: remarks?.trim() || null })
  }

  function findTask(id) {
    return tasks.value.find((task) => task.id === id)
  }

  return {
    tasks,
    sortedTasks,
    tasksForDate,
    loadTasks,
    createTask,
    advanceStep,
    stepBack,
    cancelTask,
    deleteTask,
    clearDay,
    editDetails,
    editRemarks,
  }
})
