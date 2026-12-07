<script setup>
import { computed, reactive, ref } from 'vue'
import FormattedInput from '../form/FormattedInput.vue'
import { useTasksStore } from '../../stores/tasks'
import { TASK_TYPES, TASK_TYPE_ICON, TASK_TYPE_LABEL } from '../../constants/taskTypes'
import { REQUIRED_FIELD } from '../../db/models'
import { quickFieldErrors, quickFields } from '../../utils/taskFormChecks'

// Round + button that opens a popup to create a task: tabs for Arrival and
// Departure, then the airport code and stand. The same rules as before apply:
// an arrival needs its stand, a departure its destination, and both fields
// are checked for format. Create adds the task and closes the popup.
const tasksStore = useTasksStore()

// Whether the popup is open.
const open = ref(false)

const tabs = [TASK_TYPES.ARRIVAL, TASK_TYPES.DEPARTURE].map((type) => ({
  label: TASK_TYPE_LABEL[type],
  icon: TASK_TYPE_ICON[type],
  value: type,
}))
const type = ref(TASK_TYPES.ARRIVAL)

// Airport then stand, labelled for the type (Origin or Destination).
const fields = computed(() =>
  ['airport', 'stand'].map((name) => quickFields(type.value).find((field) => field.name === name)),
)
const requiredField = computed(() => REQUIRED_FIELD[type.value])

// Shared by both tabs, so switching tab keeps what was typed.
const state = reactive({ airport: '', stand: '' })

function validate(values) {
  return quickFieldErrors(values, type.value)
}

async function create(event) {
  await tasksStore.createTask(type.value, event.data)
  open.value = false
}

// Once the popup has closed: back to the Arrival tab with empty fields, so it
// opens fresh next time.
function reset() {
  type.value = TASK_TYPES.ARRIVAL
  state.airport = ''
  state.stand = ''
}
</script>

<template>
  <UModal v-model:open="open" title="New task" @after:leave="reset">
    <!-- Round, icon only; aria-label keeps the name for screen readers. -->
    <UButton icon="i-lucide-plus" aria-label="New task" class="rounded-full" />
    <template #body>
      <!-- Tabs only switch the type: the fields below are shared, so there's no tab content. -->
      <UTabs v-model="type" :items="tabs" :content="false" class="mb-4" />
      <!-- Keyed by type: switching tab clears the previous tab's error messages. -->
      <UForm :key="type" :state="state" :validate="validate" class="space-y-4" @submit="create">
        <UFormField
          v-for="field in fields"
          :key="field.name"
          :label="field.label"
          :name="field.name"
          :required="field.name === requiredField"
        >
          <FormattedInput
            v-model="state[field.name]"
            :format="field.format"
            :placeholder="field.placeholder"
            autocomplete="off"
            class="w-full"
            v-bind="field.inputAttrs"
          />
        </UFormField>
        <UButton type="submit" label="Create" block loading-auto />
      </UForm>
    </template>
  </UModal>
</template>
