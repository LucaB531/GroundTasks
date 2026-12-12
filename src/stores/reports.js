import { defineStore } from 'pinia'
import { ref } from 'vue'
import { toDateString } from '../utils/dateTime'

// Report generation state and detection of past days with a pending report.
export const useReportsStore = defineStore('reports', () => {
  const pendingDates = ref([])

  // The date chosen on the Export view ("YYYY-MM-DD"). Kept here, so it
  // stays chosen when switching views. Today when the app starts.
  const selectedDate = ref(toDateString())

  return { pendingDates, selectedDate }
})
