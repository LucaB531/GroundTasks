// Local date and time in the formats the app stores.

const pad = (n) => String(n).padStart(2, '0')

// Calendar date, "YYYY-MM-DD" (local time).
export function toDateString(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

// Time of day, "HH:MM", 24-hour, no seconds (local time).
export function toTimeString(date = new Date()) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`
}
