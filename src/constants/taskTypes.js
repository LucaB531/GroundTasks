export const TASK_TYPES = Object.freeze({
  DEPARTURE: 'departure',
  ARRIVAL: 'arrival',
})

export const TASK_ID_PREFIX = Object.freeze({
  [TASK_TYPES.DEPARTURE]: 'DEP',
  [TASK_TYPES.ARRIVAL]: 'ARR',
})
