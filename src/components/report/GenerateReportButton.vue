<script setup>
import { computed } from 'vue'
import { TASK_STATUSES } from '../../constants/taskStatuses'
import { saveFile } from '../../adapters/fileSaver'
import { buildReportPdf, reportFileName } from '../../services/reportPdf'

// "Export" button at the end of the Export view's list: makes the day's PDF report
// and opens the share sheet to save it. Disabled when the day has no tasks or
// still has active ones.
const props = defineProps({
  date: { type: String, required: true },
  tasks: { type: Array, required: true },
})

const toast = useToast()

const hasActive = computed(() => props.tasks.some((task) => task.status === TASK_STATUSES.ACTIVE))
const disabled = computed(() => !props.tasks.length || hasActive.value)

async function generate() {
  try {
    const pdf = buildReportPdf(props.date, props.tasks)
    const saved = await saveFile(pdf, reportFileName(props.date))
    if (!saved) return
    toast.add({ title: 'Report saved', icon: 'i-lucide-check' })
  } catch (error) {
    toast.add({ title: "The report couldn't be saved", description: error.message, icon: 'i-lucide-triangle-alert' })
  }
}
</script>

<template>
  <!-- xl made 48px tall by py-3, like the popup buttons, with smaller text (text-sm). Soft green from COLORS.md (green-600), like Export in the menu: the classes replace the neutral color in each state. -->
  <UButton
    icon="i-lucide-file-down"
    label="Export"
    color="neutral"
    variant="soft"
    size="xl"
    block
    :disabled="disabled"
    loading-auto
    class="py-3 text-sm bg-green-600/10 text-green-600 outline-green-600/25 hover:bg-green-600/15 active:bg-green-600/15 disabled:bg-green-600/10 aria-disabled:bg-green-600/10"
    @click="generate"
  />
</template>
