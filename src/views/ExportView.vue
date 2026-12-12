<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import ViewHeader from '../components/navigation/ViewHeader.vue'
import ReportDatePicker from '../components/report/ReportDatePicker.vue'
import GenerateReportButton from '../components/report/GenerateReportButton.vue'
import ClearDayButton from '../components/report/ClearDayButton.vue'
import TaskList from '../components/tasks/TaskList.vue'
import { TASK_STATUSES } from '../constants/taskStatuses'
import { useReportsStore } from '../stores/reports'
import { useTasksStore } from '../stores/tasks'

// Daily report: pick a date, check that day's tasks (read-only cards), save
// the PDF with the Export button at the end of the list, then clear the day's
// tasks with the Clear button beside it.
const tasksStore = useTasksStore()
const { selectedDate } = storeToRefs(useReportsStore())

const dayTasks = computed(() => tasksStore.tasksForDate(selectedDate.value))

// Why Export and Clear are disabled when the day has active tasks.
const activeCount = computed(() => dayTasks.value.filter((task) => task.status === TASK_STATUSES.ACTIVE).length)
const activeNote = computed(() => {
  if (!activeCount.value) return undefined
  const count = activeCount.value === 1 ? '1 task is' : `${activeCount.value} tasks are`
  return `${count} still active: complete or cancel them to export or clear the day.`
})
</script>

<template>
  <ViewHeader />
  <!-- The date under its centred heading (Nuxt UI's muted text: dimmer than the rest), with more space before the tasks (mb-8, like the Tasks view's top bar). -->
  <div class="mb-8 space-y-2">
    <p class="text-center text-sm text-muted">Select the report date</p>
    <UFormField :help="activeNote">
      <ReportDatePicker v-model="selectedDate" />
    </UFormField>
  </div>
  <!-- The day's tasks under the same kind of heading. -->
  <div class="space-y-2">
    <p class="text-center text-sm text-muted">Archived Tasks</p>
    <TaskList :tasks="dayTasks" readonly empty-title="No Tasks Available" />
  </div>
  <!-- At the end of the list, after a separator, two equal halves: Export on the left, Clear on the right. -->
  <template v-if="dayTasks.length">
    <USeparator />
    <div class="grid grid-cols-2 gap-3">
      <GenerateReportButton :date="selectedDate" :tasks="dayTasks" />
      <ClearDayButton :date="selectedDate" :tasks="dayTasks" />
    </div>
  </template>
</template>
