import Dexie from 'dexie'

// Local IndexedDB database. Only indexed fields are listed in the schema;
// every other task field (times, bags, remarks…) is stored as-is.
export const db = new Dexie('GroundTasks')

db.version(1).stores({
  tasks: '++id, date, type, status, [date+type]',
})
