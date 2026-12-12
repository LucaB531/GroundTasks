<script setup>
import { ref } from 'vue'
import { useTasksStore } from '../../stores/tasks'

// Full-width "Delete task" button at the bottom of a completed or cancelled
// task's footer: deletes the task for good, after a confirmation. Red
// (red-500, COLORS.md), like the cancel X.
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
    <!-- Soft red from COLORS.md (red-500), like the cancel X: the classes replace the neutral color in each state. -->
    <UButton
      icon="i-lucide-trash-2"
      label="Delete task"
      color="neutral"
      variant="soft"
      block
      class="bg-red-500/10 text-red-500 outline-red-500/25 hover:bg-red-500/15 active:bg-red-500/15"
    />
    <template #footer>
      <UButton label="Keep task" variant="soft" color="neutral" @click="confirming = false" />
      <!-- Solid red from COLORS.md (red-500), like Cancel task's confirm button; the text stays Nuxt UI's dark text-inverted. -->
      <UButton
        label="Delete task"
        color="neutral"
        loading-auto
        class="bg-red-500 outline-red-500 hover:bg-red-500/90 active:bg-red-500/90 disabled:bg-red-500 aria-disabled:bg-red-500"
        @click="confirmDelete"
      />
    </template>
  </UModal>
</template>
