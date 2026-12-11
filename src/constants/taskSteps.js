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
