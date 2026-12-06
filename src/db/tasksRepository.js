import { db } from './database'
import { missingRequiredField } from './models'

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
