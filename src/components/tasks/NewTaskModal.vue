<script setup>
import { computed, reactive } from 'vue'
import FormattedInput from '../form/FormattedInput.vue'
import { useTasksStore } from '../../stores/tasks'
import { TASK_TYPE_LABEL } from '../../constants/taskTypes'
import { REQUIRED_FIELD } from '../../db/models'
import { quickFieldErrors, quickFields } from '../../utils/taskFormChecks'

// Popup to create a task of one type, opened by the Arrival or Departure
// button (NewTaskButton): the airport code and stand. An arrival needs its
// stand, a departure its destination, and both fields are checked for
// format. Create adds the task and closes the popup.
const props = defineProps({
  type: { type: String, required: true },
})
const open = defineModel('open', { type: Boolean, default: false })

const tasksStore = useTasksStore()

const title = computed(() => `New ${TASK_TYPE_LABEL[props.type]}`)

// Airport then stand, labelled for the type (Origin or Destination).
const fields = computed(() =>
  ['airport', 'stand'].map((name) => quickFields(props.type).find((field) => field.name === name)),
)
const requiredField = computed(() => REQUIRED_FIELD[props.type])

const state = reactive({ airport: '', stand: '' })

function validate(values) {
  return quickFieldErrors(values, props.type)
}

async function create(event) {
  await tasksStore.createTask(props.type, event.data)
  open.value = false
}

// Once the popup has closed: empty fields, so it opens fresh next time.
function reset() {
  state.airport = ''
  state.stand = ''
}
</script>

<template>
  <!-- Near the top of the screen instead of the middle (clear of the notch), so the phone keyboard doesn't cover it. -->
  <UModal
    v-model:open="open"
    :title="title"
    :ui="{ content: 'top-[max(1rem,env(safe-area-inset-top))] translate-y-0' }"
    @after:leave="reset"
  >
    <template #body>
      <!-- Keyed by type: a popup of the other type starts without error messages. -->
      <UForm :key="type" :state="state" :validate="validate" class="space-y-4" @submit="create">
        <!-- Airport and stand side by side, each half the row; the required field's * in red (red-500, COLORS.md); xl inputs (Nuxt UI's largest) made taller still by py-3 (48px), for easier tapping; the border of the selected input in primary (sky-400, COLORS.md). -->
        <div class="grid grid-cols-2 gap-4">
          <UFormField
            v-for="field in fields"
            :key="field.name"
            :label="field.label"
            :name="field.name"
            :required="field.name === requiredField"
            :ui="{ label: 'after:text-red-500' }"
          >
            <FormattedInput
              v-model="state[field.name]"
              :format="field.format"
              :placeholder="field.placeholder"
              autocomplete="off"
              size="xl"
              :ui="{ base: 'py-3 focus-visible:ring-sky-400 outline-sky-400/25' }"
              class="w-full"
              v-bind="field.inputAttrs"
            />
          </UFormField>
        </div>
        <!-- py-3 brings the xl button to 48px, the inputs' height. Soft primary from COLORS.md (sky-400), like the + button: the classes replace Nuxt UI's neutral color in each state. -->
        <UButton
          type="submit"
          label="Create"
          variant="soft"
          size="xl"
          block
          loading-auto
          class="py-3 bg-sky-400/10 text-sky-400 outline-sky-400/25 hover:bg-sky-400/15 active:bg-sky-400/15 disabled:bg-sky-400/10 aria-disabled:bg-sky-400/10"
        />
      </UForm>
    </template>
  </UModal>
</template>
