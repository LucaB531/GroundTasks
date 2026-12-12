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
  <!-- The X only opens the confirmation; the task is cancelled from there. Near the top of the screen instead of the middle (clear of the notch), like the other popups. Closing it (its own X or a tap outside) keeps the task. -->
  <UModal
    v-model:open="confirming"
    title="Cancel this task?"
    description="Its stopwatch stops and it leaves the active tasks. This can't be undone."
    :ui="{ content: 'top-[max(1rem,env(safe-area-inset-top))] translate-y-0' }"
  >
    <!-- Icon only; aria-label keeps the name for screen readers. Ghost (no background, like the finished card's chevron) with a red X from COLORS.md (red-500); a light red tint only while pressed. -->
    <UButton
      icon="i-lucide-x"
      aria-label="Cancel task"
      color="neutral"
      variant="ghost"
      class="rounded-full text-red-500 outline-red-500/25 hover:bg-red-500/10 active:bg-red-500/10"
    />
    <template #body>
      <!-- Full width, xl made 48px tall by py-3, like the other popups' Create and Save. Soft red from COLORS.md (red-500): the classes replace Nuxt UI's neutral color in each state. -->
      <UButton
        label="Cancel task"
        color="neutral"
        variant="soft"
        size="xl"
        block
        loading-auto
        class="py-3 bg-red-500/10 text-red-500 outline-red-500/25 hover:bg-red-500/15 active:bg-red-500/15 disabled:bg-red-500/10 aria-disabled:bg-red-500/10"
        @click="confirmCancel"
      />
    </template>
  </UModal>
</template>
