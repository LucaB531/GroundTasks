import { TASK_STATUSES } from '../constants/taskStatuses'
import { DAY_MS, toTimestamp } from './dateTime'

// Time since a task was assigned, for the stopwatch on the task card.
// Worked out from the stored times, so it stays right after the app is closed
// or the phone is locked.

// When the stopwatch started: the exact time of assignment, or, for a task
// created before that was saved, its date and HH:MM time.
function startMs(task) {
  return task.assignedAt ?? toTimestamp(task.date, task.assigned)
}

// When the stopwatch stopped: null while the task is active. For an older
// task without endedAt, a completed one uses its "Task complete" time
// (a day later if that's before the assignment, i.e. past midnight); a
// cancelled one has no end time, so undefined.
function endMs(task, start) {
  if (task.status === TASK_STATUSES.ACTIVE) return null
  if (task.endedAt) return task.endedAt
  if (task.status === TASK_STATUSES.COMPLETED && task.available) {
    const end = toTimestamp(task.date, task.available)
    return end < start ? end + DAY_MS : end
  }
  return undefined
}

// Milliseconds the stopwatch shows at `now` (a Date): running while the task
// is active, frozen once it's closed or cancelled. Null when it can't be
// worked out.
export function stopwatchMs(task, now) {
  const start = startMs(task)
  const end = endMs(task, start)
  if (end === undefined) return null
  return Math.max(0, (end ?? now.getTime()) - start)
}

// "MM:SS.t" under an hour, e.g. 47:23.4; "H:MM:SS.t" from then on, e.g.
// 1:05:09.8. The tenths are cut off, not rounded, like a real stopwatch.
export function formatStopwatch(ms) {
  const totalSeconds = Math.floor(ms / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor(totalSeconds / 60) % 60
  const seconds = totalSeconds % 60
  const tenths = Math.floor(ms / 100) % 10
  const pad = (n) => String(n).padStart(2, '0')
  const minutesAndSeconds = `${pad(minutes)}:${pad(seconds)}.${tenths}`
  return hours > 0 ? `${hours}:${minutesAndSeconds}` : minutesAndSeconds
}

// How long the stopwatch shows a step's split (or the total on Task
// complete) after Next step. The card stays open that long on Task complete.
export const SPLIT_MS = 5000

// Milliseconds between two recorded steps of a task, from their stored times
// (HH:MM:SS, or HH:MM on older tasks). A later step before the earlier one on
// the clock is taken as past midnight, so a day is added.
export function stepSplitMs(task, fromKey, toKey) {
  const from = toTimestamp(task.date, task[fromKey])
  let to = toTimestamp(task.date, task[toKey])
  if (to < from) to += DAY_MS
  return to - from
}

// A split between two steps, "M:SS" under an hour, e.g. 3:30; "H:MM:SS" from
// then on, e.g. 1:05:09.
export function formatSplit(ms) {
  const totalSeconds = Math.floor(ms / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor(totalSeconds / 60) % 60
  const seconds = totalSeconds % 60
  const pad = (n) => String(n).padStart(2, '0')
  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${minutes}:${pad(seconds)}`
}
