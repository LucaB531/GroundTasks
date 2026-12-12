import { TASK_TYPES } from '../constants/taskTypes'

// The task's code for its day: DEP-1, ARR-2…, from its type and day number.
const PREFIX = {
  [TASK_TYPES.DEPARTURE]: 'DEP',
  [TASK_TYPES.ARRIVAL]: 'ARR',
}

export function taskCode(task) {
  return `${PREFIX[task.type]}-${task.dayNumber ?? '?'}`
}
