import { TASK_ID_PREFIX } from '../constants/taskTypes'

// Short display name of a task: its day ID (DEP-1, ARR-2), followed by the
// flight number once it is known, e.g. "DEP-1 · AZ1234".
export function taskName(task) {
  const dayId = `${TASK_ID_PREFIX[task.type]}-${task.dayNumber}`
  return task.flightNumber ? `${dayId} · ${task.flightNumber}` : dayId
}
