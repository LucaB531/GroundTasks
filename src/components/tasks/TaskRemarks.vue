<script setup>
import { computed, ref } from 'vue'
import { useTasksStore } from '../../stores/tasks'

// Free-text remarks of a task. Typing only changes the field; Apply saves it
// and emits `saved`. Shown in the remarks popup (see TaskStepControls).
const props = defineProps({
  task: { type: Object, required: true },
})

const emit = defineEmits(['saved'])

const tasksStore = useTasksStore()

const text = ref(props.task.remarks ?? '')

// Apply is disabled until the text differs from what's saved.
const unchanged = computed(() => (text.value.trim() || null) === (props.task.remarks ?? null))

async function apply() {
  await tasksStore.saveRemarks(props.task.id, text.value)
  emit('saved')
}
</script>

<template>
  <!-- The field, with Apply below it. -->
  <div class="space-y-2">
    <!-- No visible label: the popup's title says "Remarks". autofocus opens the
         keyboard straight away on a phone. -->
    <UTextarea v-model="text" :rows="4" autofocus aria-label="Remarks" class="w-full" />
    <!-- Icon only (a check), full width; aria-label keeps the name for screen readers. -->
    <UButton icon="i-lucide-check" aria-label="Apply" block :disabled="unchanged" loading-auto @click="apply" />
  </div>
</template>
