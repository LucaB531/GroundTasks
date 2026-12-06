import Dexie from 'dexie'
import { TASKS_SCHEMA } from './models'

// Local IndexedDB database. The schema lists only the indexed fields; every
// field of a task is declared in models.js.
export const db = new Dexie('GroundTasks')

db.version(1).stores({
  tasks: TASKS_SCHEMA,
})
