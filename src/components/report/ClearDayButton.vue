<script setup>
import { computed, ref } from 'vue'
import { TASK_STATUSES } from '../../constants/taskStatuses'
import { useTasksStore } from '../../stores/tasks'

// "Clear" button at the end of the Export view's list, beside Export:
// deletes every task of the day for good, after a confirmation. Disabled,
// like Export, while the day still has active tasks.
// Orange (amber-500, COLORS.md); the confirm button in the popup stays red.
const props = defineProps({
  date: { type: String, required: true },
  tasks: { type: Array, required: true },
})

const tasksStore = useTasksStore()

// Whether the confirmation is open.
const confirming = ref(false)

const disabled = computed(() => !props.tasks.length || props.tasks.some((task) => task.status === TASK_STATUSES.ACTIVE))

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
  <!-- The button only opens the confirmation; the tasks are deleted from there. Near the top of the screen instead of the middle (clear of the notch), like the other popups. Closing it (its own X or a tap outside) keeps the tasks. -->
  <UModal v-model:open="confirming" title="Clear these tasks?" :description="description" :ui="{ content: 'top-[max(1rem,env(safe-area-inset-top))] translate-y-0' }">
    <!-- xl made 48px tall by py-3, like the popup buttons, with smaller text (text-sm). Soft orange from COLORS.md (amber-500): the classes replace the neutral color in each state. -->
    <UButton
      icon="i-lucide-trash-2"
      label="Clear"
      color="neutral"
      variant="soft"
      size="xl"
      block
      :disabled="disabled"
      class="py-3 text-sm bg-amber-500/10 text-amber-500 outline-amber-500/25 hover:bg-amber-500/15 active:bg-amber-500/15 disabled:bg-amber-500/10 aria-disabled:bg-amber-500/10"
    />
    <template #body>
      <!-- Full width, xl made 48px tall by py-3, like the other popups' buttons. Soft red from COLORS.md (red-500): the classes replace Nuxt UI's neutral color in each state. -->
      <UButton
        label="Clear tasks"
        color="neutral"
        variant="soft"
        size="xl"
        block
        loading-auto
        class="py-3 bg-red-500/10 text-red-500 outline-red-500/25 hover:bg-red-500/15 active:bg-red-500/15 disabled:bg-red-500/10 aria-disabled:bg-red-500/10"
        @click="confirmClear"
      />
    </template>
  </UModal>
</template>
