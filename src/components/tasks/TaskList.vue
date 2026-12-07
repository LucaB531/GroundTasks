<script setup>
import { useTasksStore } from '../../stores/tasks'
import TaskCard from './TaskCard.vue'

// Every task as a card: active ones on top, then completed and cancelled ones.
const tasksStore = useTasksStore()
</script>

<template>
  <div v-if="tasksStore.sortedTasks.length" class="space-y-4">
    <TaskCard v-for="task in tasksStore.sortedTasks" :key="task.id" :task="task" />
  </div>
  <UEmpty v-else icon="i-lucide-plane" title="No tasks yet" />
</template>
