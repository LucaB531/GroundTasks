import { TASK_STATUSES } from '../constants/taskStatuses'

// Time since a task was assigned, for the stopwatch on the task screen.
// Worked out from the stored times, so it stays right after the app is closed
// or the phone is locked.

const DAY_MS = 24 * 60 * 60 * 1000

// A stored "YYYY-MM-DD" date and "HH:MM" time, as ms since 1970 (local time).
function toMs(date, time) {
  return new Date(`${date}T${time}`).getTime()
}

// When the stopwatch started: the exact time of assignment, or, for a task
// created before that was saved, its date and HH:MM time.
function startMs(task) {
  return task.assignedAt ?? toMs(task.date, task.assigned)
}

// When the stopwatch stopped: null while the task is active. For an older
// task without endedAt, a completed one uses its HH:MM "Available again" time
// (a day later if that's before the assignment, i.e. past midnight); a
// cancelled one has no end time, so undefined.
function endMs(task, start) {
  if (task.status === TASK_STATUSES.ACTIVE) return null
  if (task.endedAt) return task.endedAt
  if (task.status === TASK_STATUSES.COMPLETED && task.available) {
    const end = toMs(task.date, task.available)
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

// "H:MM:SS", e.g. 0:47:23.
export function formatStopwatch(ms) {
  const totalSeconds = Math.floor(ms / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor(totalSeconds / 60) % 60
  const seconds = totalSeconds % 60
  const pad = (n) => String(n).padStart(2, '0')
  return `${hours}:${pad(minutes)}:${pad(seconds)}`
}
