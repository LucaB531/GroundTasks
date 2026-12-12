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
// the PDF with the button beside the date, then clear the day's tasks with
// the button at the end of the list (only once the report is saved).
const tasksStore = useTasksStore()
const { selectedDate } = storeToRefs(useReportsStore())

const dayTasks = computed(() => tasksStore.tasksForDate(selectedDate.value))

// Why the report button is disabled when the day has active tasks.
const activeCount = computed(() => dayTasks.value.filter((task) => task.status === TASK_STATUSES.ACTIVE).length)
const activeNote = computed(() => {
  if (!activeCount.value) return undefined
  const count = activeCount.value === 1 ? '1 task is' : `${activeCount.value} tasks are`
  return `${count} still active: complete or cancel them to generate the report.`
})
</script>

<template>
  <ViewHeader />
  <!-- The date and, beside it, the icon-only report button. -->
  <div class="flex items-start gap-2">
    <UFormField :help="activeNote" class="flex-1">
      <ReportDatePicker v-model="selectedDate" />
    </UFormField>
    <GenerateReportButton :date="selectedDate" :tasks="dayTasks" />
  </div>
  <TaskList :tasks="dayTasks" readonly empty-title="No tasks for this day" />
  <ClearDayButton v-if="dayTasks.length" :date="selectedDate" :tasks="dayTasks" />
</template>
