<script setup>
import { computed, reactive, ref } from 'vue'
import FormattedInput from '../form/FormattedInput.vue'
import { useTasksStore } from '../../stores/tasks'
import { TASK_TYPES, TASK_TYPE_ICON, TASK_TYPE_LABEL } from '../../constants/taskTypes'
import { REQUIRED_FIELD } from '../../db/models'
import { quickFieldErrors, quickFields } from '../../utils/taskFormChecks'

// Round + button that opens a popup to create a task: tabs for Arrival and
// Departure, then the airport code and stand. An arrival needs its stand, a
// departure its destination, and both fields are checked for format. Create adds the task and closes the popup.
const tasksStore = useTasksStore()

// Whether the popup is open.
const open = ref(false)

const tabs = [TASK_TYPES.ARRIVAL, TASK_TYPES.DEPARTURE].map((type) => ({
  label: TASK_TYPE_LABEL[type],
  icon: TASK_TYPE_ICON[type],
  value: type,
}))
const type = ref(TASK_TYPES.ARRIVAL)

// The selected tab's color, from COLORS.md: teal (teal-500) for Arrival,
// orange (amber-500) for Departure, like the card's header line. It replaces
// the primary color of the sliding highlight and of the focus outline.
const TAB_COLOR = {
  [TASK_TYPES.ARRIVAL]: { indicator: 'bg-teal-500', trigger: 'outline-teal-500/25' },
  [TASK_TYPES.DEPARTURE]: { indicator: 'bg-amber-500', trigger: 'outline-amber-500/25' },
}
const tabsUi = computed(() => TAB_COLOR[type.value])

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
  <!-- Near the top of the screen instead of the middle (clear of the notch), so the phone keyboard doesn't cover it. -->
  <UModal
    v-model:open="open"
    title="New Task"
    :ui="{ content: 'top-[max(1rem,env(safe-area-inset-top))] translate-y-0' }"
    @after:leave="reset"
  >
    <!-- Round, icon only, bigger than Nuxt UI's largest size: xl with p-4 and a size-10 icon makes it 72px across (xl alone is 44px). aria-label keeps the name for screen readers. Soft green from COLORS.md (green-600): the classes replace the primary color in each state of the soft variant. -->
    <UButton
      icon="i-lucide-plus"
      aria-label="New task"
      variant="soft"
      size="xl"
      :ui="{ leadingIcon: 'size-10' }"
      class="rounded-full p-4 bg-green-600/10 text-green-600 outline-green-600/25 hover:bg-green-600/15 active:bg-green-600/15"
    />
    <template #body>
      <!-- Tabs only switch the type: the fields below are shared, so there's no tab content. -->
      <UTabs v-model="type" :items="tabs" :content="false" :ui="tabsUi" class="mb-4" />
      <!-- Keyed by type: switching tab clears the previous tab's error messages. -->
      <UForm :key="type" :state="state" :validate="validate" class="space-y-4" @submit="create">
        <!-- Airport and stand side by side, each half the row; the required field's * in red (red-500, COLORS.md); xl inputs (Nuxt UI's largest) made taller still by py-3 (48px), for easier tapping. -->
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
              :ui="{ base: 'py-3' }"
              class="w-full"
              v-bind="field.inputAttrs"
            />
          </UFormField>
        </div>
        <!-- py-3 brings the xl button to 48px, the inputs' height. Soft green from COLORS.md (green-600), like the + button: the classes replace the primary color in each state. -->
        <UButton
          type="submit"
          label="Create"
          variant="soft"
          size="xl"
          block
          loading-auto
          class="py-3 bg-green-600/10 text-green-600 outline-green-600/25 hover:bg-green-600/15 active:bg-green-600/15 disabled:bg-green-600/10 aria-disabled:bg-green-600/10"
        />
      </UForm>
    </template>
  </UModal>
</template>
