<script setup>
import { ref } from 'vue'
import { useTasksStore } from '../../stores/tasks'

// Full-width "Delete task" button at the bottom of a completed or cancelled
// task's footer: deletes the task for good, after a confirmation. Plain Nuxt
// UI styling.
const props = defineProps({
  task: { type: Object, required: true },
})

const tasksStore = useTasksStore()

// Whether the confirmation is open.
const confirming = ref(false)

async function confirmDelete() {
  await tasksStore.deleteTask(props.task.id)
  confirming.value = false
}
</script>

<template>
  <!-- The button only opens the confirmation; the task is deleted from there. -->
  <UModal
    v-model:open="confirming"
    title="Delete this task?"
    description="It's removed from the phone and from the report. This can't be undone."
    :ui="{ footer: 'justify-end' }"
  >
    <UButton icon="i-lucide-trash-2" label="Delete task" color="neutral" variant="soft" block />
    <template #footer>
      <UButton label="Keep task" variant="soft" color="neutral" @click="confirming = false" />
      <UButton label="Delete task" color="neutral" loading-auto @click="confirmDelete" />
    </template>
  </UModal>
</template>
