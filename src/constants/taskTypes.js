export const TASK_TYPES = Object.freeze({
  DEPARTURE: 'departure',
  ARRIVAL: 'arrival',
})

// Name of each type as shown to the user.
export const TASK_TYPE_LABEL = Object.freeze({
  [TASK_TYPES.DEPARTURE]: 'Departure',
  [TASK_TYPES.ARRIVAL]: 'Arrival',
})

// Icon of each type (card header, new task tabs): a plane taking off or
// landing.
export const TASK_TYPE_ICON = Object.freeze({
  [TASK_TYPES.DEPARTURE]: 'i-lucide-plane-takeoff',
  [TASK_TYPES.ARRIVAL]: 'i-lucide-plane-landing',
})
