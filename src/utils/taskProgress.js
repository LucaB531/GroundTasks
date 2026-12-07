import { TASK_STEPS } from '../constants/taskSteps'

// Where a task is in its step flow (see constants/taskSteps.js).

// The furthest step in the flow that has a time (Assigned for a new task).
export function lastRecordedStep(task) {
  return TASK_STEPS[task.type].findLast((step) => task[step.key])
}

// The step after the last recorded one; null once the flow is finished.
export function nextStep(task) {
  const steps = TASK_STEPS[task.type]
  const last = lastRecordedStep(task)
  return steps[steps.indexOf(last) + 1] ?? null
}
