import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { TASK_STATUSES } from '../constants/taskStatuses'
import { addTask, getAllTasks, updateTask as updateStoredTask } from '../db/tasksRepository'
import { newTask } from '../db/models'
import { TASK_STEPS } from '../constants/taskSteps'
import { DAY_MS, toDateString, toTimeString, toTimestamp } from '../utils/dateTime'
import { lastRecordedStep, nextStep } from '../utils/taskProgress'

// All tasks of the current and pending days, kept in step with IndexedDB:
// every action writes through the db/ layer, then updates the list here.
export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref([])

  // Tasks still in progress (neither completed nor cancelled).
  const activeTasks = computed(() => tasks.value.filter((task) => task.status === TASK_STATUSES.ACTIVE))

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

  // Saves every editable field from the edit form: flight number, airport,
  // stand, the step times (HH:MM) and remarks. An empty value is stored as
  // null; the database refuses to empty the required field. Keeps the rest in
  // step with the times:
  // - a changed Assigned time moves the stopwatch's start to that minute;
  // - for a task not cancelled, an "Task complete" time completes it (the
  //   stopwatch stops at that minute, a day later if it's before Assigned,
  //   i.e. past midnight), and an empty one makes it active again.
  function editTask(id, values) {
    const task = findTask(id)
    const changes = { remarks: values.remarks?.trim() || null }
    const names = ['flightNumber', 'airport', 'stand', ...TASK_STEPS[task.type].map((step) => step.key)]
    for (const name of names) changes[name] = values[name] || null

    if (changes.assigned !== task.assigned) {
      changes.assignedAt = toTimestamp(task.date, changes.assigned)
    }
    if (task.status !== TASK_STATUSES.CANCELLED) {
      if (!changes.available) {
        changes.status = TASK_STATUSES.ACTIVE
        changes.endedAt = null
      } else {
        changes.status = TASK_STATUSES.COMPLETED
        if (changes.available !== task.available || !task.endedAt) {
          const start = toTimestamp(task.date, changes.assigned)
          const end = toTimestamp(task.date, changes.available)
          changes.endedAt = end < start ? end + DAY_MS : end
        }
      }
    }
    return updateTask(id, changes)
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

  return { tasks, activeTasks, sortedTasks, loadTasks, createTask, recordStep, advanceStep, stepBack, cancelTask, editTask, editDetails, editRemarks }
})
