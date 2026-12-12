import { defineStore } from 'pinia'
import { ref } from 'vue'
import { toDateString } from '../utils/dateTime'

// Report generation state and detection of past days with a pending report.
export const useReportsStore = defineStore('reports', () => {
  const pendingDates = ref([])

  // The date chosen on the Export view ("YYYY-MM-DD"). Kept here, so it
  // stays chosen when switching views. Today when the app starts.
  const selectedDate = ref(toDateString())

  // For each date whose report was saved since the app started: a snapshot
  // of the tasks it was made from. Not stored, so it's lost on restart.
  const reportedSnapshots = ref({})

  const snapshot = (tasks) => JSON.stringify(tasks)

  // Records that the report of `date` was saved, made from `tasks`.
  function markReported(date, tasks) {
    reportedSnapshots.value[date] = snapshot(tasks)
  }

  // Whether the report of `date` was saved and its tasks haven't changed
  // since (a change in the Tasks view makes the saved report out of date).
  function isReported(date, tasks) {
    return reportedSnapshots.value[date] === snapshot(tasks)
  }

  return { pendingDates, selectedDate, markReported, isReported }
})
