<script setup>
import { ref } from 'vue'
import { useTasksStore } from '../../stores/tasks'

// X that cancels the task, after a confirmation. The task's data is kept.
// Shown only while the task is active (TaskCard puts a chevron there after).
const props = defineProps({
  task: { type: Object, required: true },
})

const tasksStore = useTasksStore()

// Whether the confirmation is open.
const confirming = ref(false)

async function confirmCancel() {
  await tasksStore.cancelTask(props.task.id)
  confirming.value = false
}
</script>

<template>
  <!-- The X only opens the confirmation; the task is cancelled from there. -->
  <UModal
    v-model:open="confirming"
    title="Cancel this task?"
    description="Its stopwatch stops and it leaves the active tasks. This can't be undone."
    :ui="{ footer: 'justify-end' }"
  >
    <!-- Icon only; aria-label keeps the name for screen readers. Soft red from COLORS.md (red-500): the classes replace the neutral color in each state. -->
    <UButton
      icon="i-lucide-x"
      aria-label="Cancel task"
      color="neutral"
      variant="soft"
      class="rounded-full bg-red-500/10 text-red-500 outline-red-500/25 hover:bg-red-500/15 active:bg-red-500/15"
    />
    <template #footer>
      <UButton label="Keep task" variant="soft" color="neutral" @click="confirming = false" />
      <!-- Solid red from COLORS.md (red-500): the classes replace the neutral color in each state; the text stays Nuxt UI's dark text-inverted, as on its solid buttons. -->
      <UButton
        label="Cancel task"
        color="neutral"
        loading-auto
        class="bg-red-500 outline-red-500 hover:bg-red-500/90 active:bg-red-500/90 disabled:bg-red-500 aria-disabled:bg-red-500"
        @click="confirmCancel"
      />
    </template>
  </UModal>
</template>
