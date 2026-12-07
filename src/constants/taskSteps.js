import { TASK_TYPES } from './taskTypes'

// Ordered step flows. Each step stores an HH:MM time under its `key`.
// `label` is the step's name (spec, report); `button` is the text of its
// button on the task screen. Assigned has no button: it's set when the task
// is created.
export const TASK_STEPS = Object.freeze({
  [TASK_TYPES.DEPARTURE]: [
    { key: 'assigned', label: 'Assigned' },
    { key: 'taken', label: 'Taken', button: 'Taken' },
    { key: 'onStand', label: 'On stand', button: 'On stand' },
    { key: 'workStart', label: 'Load start', button: 'Start task' },
    { key: 'workComplete', label: 'Load complete', button: 'Complete task' },
    { key: 'available', label: 'Available again', button: 'Close task' },
  ],
  [TASK_TYPES.ARRIVAL]: [
    { key: 'assigned', label: 'Assigned' },
    { key: 'onStand', label: 'On stand', button: 'On stand' },
    { key: 'workStart', label: 'Unload start', button: 'Start task' },
    { key: 'workComplete', label: 'Unload complete', button: 'Complete task' },
    { key: 'available', label: 'Available again', button: 'Close task' },
  ],
})
