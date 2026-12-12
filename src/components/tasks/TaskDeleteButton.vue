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
  <!-- The button only opens the confirmation; the task is deleted from there. Near the top of the screen instead of the middle (clear of the notch), like the other popups. Closing it (its own X or a tap outside) keeps the task. -->
  <UModal
    v-model:open="confirming"
    title="Delete this task?"
    description="It's removed from the phone and from the report. This can't be undone."
    :ui="{ content: 'top-[max(1rem,env(safe-area-inset-top))] translate-y-0' }"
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
    <template #body>
      <!-- Full width, xl made 48px tall by py-3, like the other popups' buttons. Soft red from COLORS.md (red-500): the classes replace Nuxt UI's neutral color in each state. -->
      <UButton
        label="Delete task"
        color="neutral"
        variant="soft"
        size="xl"
        block
        loading-auto
        class="py-3 bg-red-500/10 text-red-500 outline-red-500/25 hover:bg-red-500/15 active:bg-red-500/15 disabled:bg-red-500/10 aria-disabled:bg-red-500/10"
        @click="confirmDelete"
      />
    </template>
  </UModal>
</template>
