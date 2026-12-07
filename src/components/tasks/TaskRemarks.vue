<script setup>
import { computed, ref } from 'vue'
import { useTasksStore } from '../../stores/tasks'

// Free-text remarks of a task. Typing only changes the field; Apply saves it.
const props = defineProps({
  task: { type: Object, required: true },
})

const tasksStore = useTasksStore()

const text = ref(props.task.remarks ?? '')

// Apply is disabled until the text differs from what's saved.
const unchanged = computed(() => (text.value.trim() || null) === (props.task.remarks ?? null))

function apply() {
  return tasksStore.saveRemarks(props.task.id, text.value)
}
</script>

<template>
  <!-- One wrapper, so in a flex column the Apply button keeps its own width. -->
  <div class="space-y-4">
    <UFormField label="Remarks">
      <UTextarea v-model="text" class="w-full" />
    </UFormField>
    <UButton label="Apply" :disabled="unchanged" loading-auto @click="apply" />
  </div>
</template>
