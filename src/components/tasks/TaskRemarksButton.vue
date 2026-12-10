<script setup>
import { computed, ref } from 'vue'
import { useTasksStore } from '../../stores/tasks'

// Middle button of the task card's footer: opens a popup with the task's
// remarks in a text box. Save stores them (emptied, they're removed) and
// closes the popup. Labelled "Add remarks", or "Edit remarks" once there are
// some. `ui` styles the button like the footer's other buttons.
const props = defineProps({
  task: { type: Object, required: true },
  ui: { type: Object, default: undefined },
})

const tasksStore = useTasksStore()

// Whether the popup is open.
const open = ref(false)

const label = computed(() => (props.task.remarks ? 'Edit remarks' : 'Add remarks'))

// Filled from the task each time the popup opens.
const remarks = ref('')

function fill() {
  remarks.value = props.task.remarks ?? ''
}

async function save() {
  await tasksStore.editRemarks(props.task.id, remarks.value)
  open.value = false
}
</script>

<template>
  <UModal v-model:open="open" title="Remarks" @update:open="(value) => value && fill()">
    <UButton icon="i-lucide-message-square-text" :label="label" variant="ghost" color="neutral" :ui="ui" />
    <template #body>
      <form class="space-y-4" @submit.prevent="save">
        <UTextarea v-model="remarks" :rows="4" autoresize placeholder="Remarks" class="w-full" />
        <UButton type="submit" label="Save" block />
      </form>
    </template>
  </UModal>
</template>
