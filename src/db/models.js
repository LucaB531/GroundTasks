import { TASK_TYPES } from '../constants/taskTypes'
import { TASK_STATUSES } from '../constants/taskStatuses'
import { isValidIata, isValidStand } from '../utils/validation'

// Every field of a record in the `tasks` table, in one place (like a Django
// model). IndexedDB itself only knows the indexes; this file is what says
// which other fields a task has.
//
// Each field can declare:
//   type         'number' or 'string'
//   format       how the string is written (documentation only)
//   values       the allowed values
//   indexed      true: part of the Dexie schema, so it can be searched
//   auto         set by the database layer, never passed in (id, dayNumber)
//   nullable     an empty value is stored as null
//   requiredFor  task types that can't be saved without this field
//   validate     check run on a non-empty value
export const TASK_FIELDS = Object.freeze({
  id: { type: 'number', auto: true }, // primary key, auto-increment
  date: { type: 'string', format: 'YYYY-MM-DD', indexed: true }, // date of assignment, local time
  type: { type: 'string', values: Object.values(TASK_TYPES), indexed: true },
  status: { type: 'string', values: Object.values(TASK_STATUSES), indexed: true },
  dayNumber: { type: 'number', auto: true }, // 1, 2… per date and type (DEP-1, ARR-2…)
  flightNumber: { type: 'string', nullable: true },
  // Destination for a departure, origin for an arrival.
  airport: { type: 'string', format: 'IATA, 3 letters', nullable: true, requiredFor: [TASK_TYPES.DEPARTURE], validate: isValidIata },
  stand: { type: 'string', format: '100–999', nullable: true, requiredFor: [TASK_TYPES.ARRIVAL], validate: isValidStand },
  assigned: { type: 'string', format: 'HH:MM:SS' }, // time of assignment, local time
  // Exact times, for the stopwatch on the task card. Tasks created before
  // these fields existed have them null (see utils/taskStopwatch.js).
  assignedAt: { type: 'number', format: 'ms since 1970 (Date.now())', nullable: true }, // time of assignment
  endedAt: { type: 'number', format: 'ms since 1970 (Date.now())', nullable: true }, // closed or cancelled; null while active
  // Step times, local time, recorded by the card's Next step button (see
  // constants/taskSteps.js). Tasks saved before the seconds were added have
  // HH:MM times.
  taken: { type: 'string', format: 'HH:MM:SS', nullable: true }, // departures only
  onStand: { type: 'string', format: 'HH:MM:SS', nullable: true },
  workStart: { type: 'string', format: 'HH:MM:SS', nullable: true }, // load or unload start
  workComplete: { type: 'string', format: 'HH:MM:SS', nullable: true }, // load or unload complete
  // Arrivals only. Tasks created before this field existed don't have it.
  onBelt: { type: 'string', format: 'HH:MM:SS', nullable: true },
  available: { type: 'string', format: 'HH:MM:SS', nullable: true }, // task complete; also completes the task
  remarks: { type: 'string', nullable: true },
})

// Indexes on more than one field.
const TASK_COMPOUND_INDEXES = ['[date+type]']

// The Dexie schema string for the `tasks` table, built from the fields above:
// '++id, date, type, status, [date+type]'.
export const TASKS_SCHEMA = [
  '++id',
  ...Object.keys(TASK_FIELDS).filter((name) => TASK_FIELDS[name].indexed),
  ...TASK_COMPOUND_INDEXES,
].join(', ')

// The field a task of each type can't be saved without:
// { departure: 'airport', arrival: 'stand' }.
export const REQUIRED_FIELD = Object.freeze(
  Object.fromEntries(
    Object.values(TASK_TYPES).map((type) => [
      type,
      Object.keys(TASK_FIELDS).find((name) => TASK_FIELDS[name].requiredFor?.includes(type)),
    ]),
  ),
)

// Name of the required field when it's missing from the task, otherwise null.
export function missingRequiredField(task) {
  const name = REQUIRED_FIELD[task.type]
  if (!name) return null
  return String(task[name] ?? '').trim() ? null : name
}

// A task record with every field except the auto ones, taken from `values`.
// An empty nullable field becomes null.
export function newTask(values) {
  const task = {}
  for (const [name, field] of Object.entries(TASK_FIELDS)) {
    if (field.auto) continue
    const value = values[name]
    task[name] = field.nullable && (value === undefined || value === '') ? null : value
  }
  return task
}
