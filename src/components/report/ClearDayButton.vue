<script setup>
import { computed, ref } from 'vue'
import { useReportsStore } from '../../stores/reports'
import { useTasksStore } from '../../stores/tasks'

// Full-width "Clear tasks" button at the end of the Export view's list:
// deletes every task of the day for good, after a confirmation. Disabled
// until the day's report is saved (and its tasks haven't changed since).
// Red (red-500, COLORS.md), like the Delete task button.
const props = defineProps({
  date: { type: String, required: true },
  tasks: { type: Array, required: true },
})

const tasksStore = useTasksStore()
const reportsStore = useReportsStore()

// Whether the confirmation is open.
const confirming = ref(false)

const disabled = computed(() => !props.tasks.length || !reportsStore.isReported(props.date, props.tasks))

const description = computed(() => {
  const count = props.tasks.length === 1 ? '1 task' : `${props.tasks.length} tasks`
  const day = new Date(`${props.date}T00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  return `${count} of ${day} will be removed from the phone. This can't be undone.`
})

async function confirmClear() {
  await tasksStore.clearDay(props.date)
  confirming.value = false
}
</script>

<template>
  <!-- The button only opens the confirmation; the tasks are deleted from there. -->
  <UModal v-model:open="confirming" title="Clear these tasks?" :description="description" :ui="{ footer: 'justify-end' }">
    <!-- Soft red from COLORS.md (red-500), like Delete task: the classes replace the neutral color in each state. -->
    <UButton
      icon="i-lucide-trash-2"
      label="Clear tasks"
      color="neutral"
      variant="soft"
      size="xl"
      block
      :disabled="disabled"
      class="bg-red-500/10 text-red-500 outline-red-500/25 hover:bg-red-500/15 active:bg-red-500/15 disabled:bg-red-500/10 aria-disabled:bg-red-500/10"
    />
    <template #footer>
      <UButton label="Keep tasks" variant="soft" color="neutral" @click="confirming = false" />
      <!-- Solid red from COLORS.md (red-500), like Delete task's confirm button. -->
      <UButton
        label="Clear tasks"
        color="neutral"
        loading-auto
        class="bg-red-500 outline-red-500 hover:bg-red-500/90 active:bg-red-500/90 disabled:bg-red-500 aria-disabled:bg-red-500"
        @click="confirmClear"
      />
    </template>
  </UModal>
</template>
