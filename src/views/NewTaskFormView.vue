<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTasksStore } from '../stores/tasks'
import { TASK_TYPES } from '../constants/taskTypes'
import VoiceButton from '../components/voice/VoiceButton.vue'
import NewTaskForm from '../components/tasks/NewTaskForm.vue'

// Details of a new departure or arrival, filled by voice or by the quick fields.
const props = defineProps({
  type: { type: String, required: true },
})

const title = computed(() => (props.type === TASK_TYPES.DEPARTURE ? 'New Departure Task' : 'New Arrival Task'))

const tasksStore = useTasksStore()
const router = useRouter()

// Saves the task (assigned now) and opens it.
async function onConfirm(details) {
  const task = await tasksStore.createTask(props.type, details)
  await router.push({ name: 'task', params: { id: String(task.id) } })
}
</script>

<template>
  <section class="space-y-4">
    <h1 class="text-center text-2xl font-bold">{{ title }}</h1>
    <h3 class="text-center">Add Informations.</h3>
    <div class="flex justify-end">
      <UButton icon="i-lucide-arrow-left" size="sm" variant="soft" aria-label="Back to New Task" :to="{ name: 'new-task' }" />
    </div>
    <div class="flex justify-center">
      <VoiceButton />
    </div>
    <!-- Keyed by type: switching between departure and arrival starts a fresh form. -->
    <NewTaskForm :key="type" :type="type" :on-submit="onConfirm" />
  </section>
</template>
