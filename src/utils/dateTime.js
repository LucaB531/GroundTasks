// Local date and time in the formats the app stores.

const pad = (n) => String(n).padStart(2, '0')

// A day, in ms.
export const DAY_MS = 24 * 60 * 60 * 1000

// A stored "YYYY-MM-DD" date and "HH:MM:SS" time ("HH:MM" on older tasks),
// as ms since 1970 (local time).
export function toTimestamp(date, time) {
  return new Date(`${date}T${time}`).getTime()
}

// Calendar date, "YYYY-MM-DD" (local time).
export function toDateString(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

// Time of day, "HH:MM:SS", 24-hour (local time). Tasks saved before the
// seconds were added keep their "HH:MM" times.
export function toTimeString(date = new Date()) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}
