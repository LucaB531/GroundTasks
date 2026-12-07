import { TASK_ID_PREFIX, TASK_TYPES } from '../constants/taskTypes'

// Short display name of a task, from its most relevant field: the airport
// (destination for a departure, origin for an arrival), e.g. "FCO". An
// arrival without its origin uses its stand ("205"); otherwise the day ID is
// used (DEP-1, ARR-2). The flight number is added once it is known, e.g.
// "FCO · AZ1234".
export function taskName(task) {
  const fallback = task.type === TASK_TYPES.ARRIVAL ? task.stand : null
  const name = task.airport || fallback || `${TASK_ID_PREFIX[task.type]}-${task.dayNumber}`
  return task.flightNumber ? `${name} · ${task.flightNumber}` : name
}
