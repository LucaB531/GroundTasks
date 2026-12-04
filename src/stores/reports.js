import { defineStore } from 'pinia'
import { ref } from 'vue'

// Report generation state and detection of past days with a pending report.
export const useReportsStore = defineStore('reports', () => {
  const pendingDates = ref([])

  return { pendingDates }
})
