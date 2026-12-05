<script setup>
import { computed, reactive } from 'vue'
import FormattedInput from '../form/FormattedInput.vue'
import { NEW_TASK_FIELDS, NEW_TASK_FIELD_ORDER } from '../../constants/newTaskFields'
import { isValidIata, isValidStand, STAND_MIN, STAND_MAX } from '../../utils/validation'

// Quick fields for a new task: flight number, airport code and stand, in the
// order set for the task type. Every field is optional; values are cleaned up
// as they are typed.
const props = defineProps({
  type: { type: String, required: true },
  // Called with the field values once they are valid. While it runs (it can
  // be async) the form is disabled and Confirm shows a spinner, so a double
  // tap can't save twice.
  onSubmit: { type: Function, required: true },
})

const fields = computed(() =>
  NEW_TASK_FIELD_ORDER[props.type].map((name) => {
    const field = NEW_TASK_FIELDS[name]
    const label = typeof field.label === 'string' ? field.label : field.label[props.type]
    return { ...field, name, label }
  }),
)

const state = reactive({
  flightNumber: '',
  airport: '',
  stand: '',
})

function validate(values) {
  const errors = []
  if (!isValidIata(values.airport)) {
    errors.push({ name: 'airport', message: 'Enter 3 letters' })
  }
  if (!isValidStand(values.stand)) {
    errors.push({ name: 'stand', message: `Enter a stand from ${STAND_MIN} to ${STAND_MAX}` })
  }
  return errors
}

async function submit(event) {
  await props.onSubmit(event.data)
}
</script>

<template>
  <UForm :state="state" :validate="validate" class="space-y-4" @submit="submit">
    <UFormField v-for="field in fields" :key="field.name" :label="field.label" :name="field.name">
      <FormattedInput
        v-model="state[field.name]"
        :format="field.format"
        :placeholder="field.placeholder"
        autocomplete="off"
        class="w-full"
        v-bind="field.inputAttrs"
      />
    </UFormField>

    <UButton type="submit" label="Confirm" block loading-auto />
  </UForm>
</template>
