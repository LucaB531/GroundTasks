<script setup>
import { computed, reactive } from 'vue'
import FormattedInput from '../form/FormattedInput.vue'
import { TASK_STEPS } from '../../constants/taskSteps'
import { REQUIRED_FIELD } from '../../db/models'
import { quickFieldErrors, quickFields } from '../../utils/taskFormChecks'
import { useTasksStore } from '../../stores/tasks'

// Every editable field of a task, filled with its saved values: the quick
// fields (same rules as the new task form), a time for each step (including
// steps not recorded yet) and the remarks. Save writes them all and emits
// `saved`.
const props = defineProps({
  task: { type: Object, required: true },
})

const emit = defineEmits(['saved'])

const tasksStore = useTasksStore()

const fields = computed(() => quickFields(props.task.type))
const steps = computed(() => TASK_STEPS[props.task.type])
const requiredField = computed(() => REQUIRED_FIELD[props.task.type])

// Starts from the saved values; an empty one is ''.
const state = reactive({
  flightNumber: props.task.flightNumber ?? '',
  airport: props.task.airport ?? '',
  stand: props.task.stand ?? '',
  ...Object.fromEntries(TASK_STEPS[props.task.type].map((step) => [step.key, props.task[step.key] ?? ''])),
  remarks: props.task.remarks ?? '',
})

function validate(values) {
  const errors = quickFieldErrors(values, props.task.type)
  // Steps happen in order: Assigned always has a time, and a step can't be
  // empty while a later one has a time.
  const keys = steps.value.map((step) => step.key)
  const lastWithTime = keys.findLastIndex((key) => values[key])
  keys.forEach((key, index) => {
    if (values[key]) return
    if (key === 'assigned') errors.push({ name: key, message: 'Required' })
    else if (index < lastWithTime) errors.push({ name: key, message: 'Required: a later step has a time' })
  })
  return errors
}

async function submit(event) {
  await tasksStore.editTask(props.task.id, event.data)
  emit('saved')
}
</script>

<template>
  <UForm :state="state" :validate="validate" class="space-y-4" @submit="submit">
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

    <USeparator />

    <!-- Step times in two columns, to save height. type="time" opens the
         phone's own time picker and stores HH:MM, like the step buttons. -->
    <div class="grid grid-cols-2 gap-4">
      <UFormField
        v-for="step in steps"
        :key="step.key"
        :label="step.label"
        :name="step.key"
        :required="step.key === 'assigned'"
      >
        <UInput v-model="state[step.key]" type="time" class="w-full" />
      </UFormField>
    </div>

    <USeparator />

    <UFormField label="Remarks" name="remarks">
      <UTextarea v-model="state.remarks" :rows="3" class="w-full" />
    </UFormField>

    <UButton type="submit" label="Save" block loading-auto />
  </UForm>
</template>
