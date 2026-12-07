<script setup>
import { taskName } from '../../utils/taskName'

// One task on the list. Placeholder: shows only the task's name and status
// until the card is designed.
defineProps({
  task: { type: Object, required: true },
})
</script>

<template>
  <UCard>
    <p>{{ taskName(task) }}</p>
    <p class="text-sm text-muted">{{ task.status }}</p>
  </UCard>
</template>
