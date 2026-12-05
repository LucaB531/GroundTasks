import { TASK_ID_PREFIX, TASK_TYPES } from '../constants/taskTypes'

// Short display name of a task, from its most relevant field:
// the destination airport for a departure ("FCO"), the stand for an arrival ("205").
// Until that field is filled in, the day ID is used instead (DEP-1, ARR-2).
// The flight number is added once it is known, e.g. "FCO · AZ1234".
export function taskName(task) {
  const mainField = task.type === TASK_TYPES.DEPARTURE ? task.airport : task.stand
  const name = mainField || `${TASK_ID_PREFIX[task.type]}-${task.dayNumber}`
  return task.flightNumber ? `${name} · ${task.flightNumber}` : name
}
