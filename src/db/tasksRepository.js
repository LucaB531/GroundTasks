import { db } from './database'
import { missingRequiredField } from './models'
import { TASK_STATUSES } from '../constants/taskStatuses'

// Reads and writes of tasks in IndexedDB.

export function getAllTasks() {
  return db.tasks.toArray()
}

// Adds a task and gives it the next day number for its date and type
// (DEP-1, DEP-2…). Runs in one transaction, so two quick saves can't get
// the same number. Returns the stored task, with its database id.
// Refuses a task without its type's required field (see REQUIRED_FIELD in models.js).
export function addTask(task) {
  const missing = missingRequiredField(task)
  if (missing) {
    return Promise.reject(new Error(`A ${task.type} task can't be saved without its ${missing}`))
  }
  return db.transaction('rw', db.tasks, async () => {
    const sameDay = await db.tasks.where('[date+type]').equals([task.date, task.type]).toArray()
    const dayNumber = sameDay.reduce((max, t) => Math.max(max, t.dayNumber ?? 0), 0) + 1
    const stored = { ...task, dayNumber }
    stored.id = await db.tasks.add(stored)
    return stored
  })
}

// Saves `changes` (some of a task's fields) to the task with this id.
// Returns the updated task. Refuses a change that would empty the task's
// required field.
export function updateTask(id, changes) {
  return db.transaction('rw', db.tasks, async () => {
    const current = await db.tasks.get(id)
    if (!current) throw new Error(`No task with id ${id}`)
    const updated = { ...current, ...changes }
    const missing = missingRequiredField(updated)
    if (missing) throw new Error(`A ${updated.type} task can't be saved without its ${missing}`)
    await db.tasks.put(updated)
    return updated
  })
}

// Removes the task with this id for good.
export function deleteTask(id) {
  return db.tasks.delete(id)
}

// Removes for good every completed and cancelled task of a date
// ("YYYY-MM-DD"). Active tasks are kept. Returns how many were removed.
export function deleteFinishedTasksByDate(date) {
  return db.tasks
    .where('date')
    .equals(date)
    .and((task) => task.status !== TASK_STATUSES.ACTIVE)
    .delete()
}
