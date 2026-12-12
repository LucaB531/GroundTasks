import { TASK_TYPES } from './taskTypes'

// Ordered step flows. Each step stores an HH:MM:SS time under its `key`
// (HH:MM on tasks saved before the seconds were added).
// `label` is the step's name, shown on the card (the Next step button, the
// "… at" line under the last time) and in the spec. Assigned is set when the
// task is created.
export const TASK_STEPS = Object.freeze({
  [TASK_TYPES.DEPARTURE]: [
    { key: 'assigned', label: 'Assigned' },
    { key: 'taken', label: 'En Route' },
    { key: 'onStand', label: 'On stand' },
    { key: 'workStart', label: 'Load start' },
    { key: 'workComplete', label: 'Load complete' },
    { key: 'available', label: 'Task complete' },
  ],
  [TASK_TYPES.ARRIVAL]: [
    { key: 'assigned', label: 'Assigned' },
    { key: 'onStand', label: 'On stand' },
    { key: 'workStart', label: 'Unload start' },
    { key: 'workComplete', label: 'Unload complete' },
    { key: 'onBelt', label: 'On belt' },
    { key: 'available', label: 'Task complete' },
  ],
})

// Each step's icon (after Assigned), shown over the card's progress bar and
// on the Next step button.
// - Departure: En Route (truck), On stand (parking sign), Load start
//   (luggage), Load complete (package with a check), Task complete (flag).
// - Arrival: On stand, Unload start, Unload complete (same icons as the
//   departure's), On belt (baggage claim), Task complete (flag).
export const STEP_ICON = Object.freeze({
  taken: 'i-lucide-truck',
  onStand: 'i-lucide-square-parking',
  workStart: 'i-lucide-luggage',
  workComplete: 'i-lucide-package-check',
  onBelt: 'i-lucide-baggage-claim',
  available: 'i-lucide-flag',
})
