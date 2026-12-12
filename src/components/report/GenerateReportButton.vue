<script setup>
import { computed } from 'vue'
import { TASK_STATUSES } from '../../constants/taskStatuses'
import { saveFile } from '../../adapters/fileSaver'
import { buildReportPdf, reportFileName } from '../../services/reportPdf'
import { useReportsStore } from '../../stores/reports'

// Icon-only button beside the Export view's date: makes the day's PDF report
// and opens the share sheet to save it. Disabled when the day has no tasks or
// still has active ones. Once the file is saved, the report counts as done
// (reports store), which turns on the Clear tasks button.
const props = defineProps({
  date: { type: String, required: true },
  tasks: { type: Array, required: true },
})

const reportsStore = useReportsStore()
const toast = useToast()

const hasActive = computed(() => props.tasks.some((task) => task.status === TASK_STATUSES.ACTIVE))
const disabled = computed(() => !props.tasks.length || hasActive.value)

async function generate() {
  try {
    const pdf = buildReportPdf(props.date, props.tasks)
    const saved = await saveFile(pdf, reportFileName(props.date))
    if (!saved) return
    reportsStore.markReported(props.date, props.tasks)
    toast.add({ title: 'Report saved', icon: 'i-lucide-check' })
  } catch (error) {
    toast.add({ title: "The report couldn't be saved", description: error.message, icon: 'i-lucide-triangle-alert' })
  }
}
</script>

<template>
  <!-- Like the + button on the Tasks view (soft, xl). -->
  <UButton
    icon="i-lucide-file-down"
    aria-label="Generate report"
    variant="soft"
    size="xl"
    :disabled="disabled"
    loading-auto
    @click="generate"
  />
</template>
