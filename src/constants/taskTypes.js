export const TASK_TYPES = Object.freeze({
  DEPARTURE: 'departure',
  ARRIVAL: 'arrival',
})

// Name of each type as shown to the user.
export const TASK_TYPE_LABEL = Object.freeze({
  [TASK_TYPES.DEPARTURE]: 'Departure',
  [TASK_TYPES.ARRIVAL]: 'Arrival',
})

export const TASK_ID_PREFIX = Object.freeze({
  [TASK_TYPES.DEPARTURE]: 'DEP',
  [TASK_TYPES.ARRIVAL]: 'ARR',
})
