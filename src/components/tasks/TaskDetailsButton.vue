<script setup>
import { computed, reactive, ref } from 'vue'
import FormattedInput from '../form/FormattedInput.vue'
import { useTasksStore } from '../../stores/tasks'
import { TASK_TYPE_ICON } from '../../constants/taskTypes'
import { REQUIRED_FIELD } from '../../db/models'
import { quickFieldErrors, quickFields } from '../../utils/taskFormChecks'

// The plane icon in the task card's header, as a button: it opens a popup to
// change the task's airport code and stand. Only the icon is tappable, so a
// tap elsewhere on the header can't open it by mistake. Same fields and
// checks as the new task popup; Save stores them and closes the popup.
const props = defineProps({
  task: { type: Object, required: true },
})

const tasksStore = useTasksStore()

// Whether the popup is open.
const open = ref(false)

// Airport then stand, labelled for the task's type (Origin or Destination).
const fields = computed(() =>
  ['airport', 'stand'].map((name) => quickFields(props.task.type).find((field) => field.name === name)),
)
const requiredField = computed(() => REQUIRED_FIELD[props.task.type])

// Filled from the task each time the popup opens.
const state = reactive({ airport: '', stand: '' })

function fill() {
  state.airport = props.task.airport ?? ''
  state.stand = props.task.stand ?? ''
}

function validate(values) {
  return quickFieldErrors(values, props.task.type)
}

async function save(event) {
  await tasksStore.editDetails(props.task.id, event.data)
  open.value = false
}
</script>

<template>
  <!-- Near the top of the screen instead of the middle (clear of the notch), so the phone keyboard doesn't cover it. -->
  <UModal
    v-model:open="open"
    title="Edit task"
    :ui="{ content: 'top-[max(1rem,env(safe-area-inset-top))] translate-y-0' }"
    @update:open="(value) => value && fill()"
  >
    <!-- The header's plane icon, one size smaller than the stand and airport code; -m-1 cancels p-1, so the bigger tap area doesn't move the header. -->
    <UButton variant="ghost" color="neutral" aria-label="Edit airport and stand" class="-m-1 p-1 text-2xl">
      <!-- Grey plane for both task types. -->
      <UIcon :name="TASK_TYPE_ICON[task.type]" class="text-neutral-400" />
    </UButton>
    <template #body>
      <UForm :state="state" :validate="validate" class="space-y-4" @submit="save">
        <!-- Airport and stand side by side, each half the row; the required field's * in red (red-500, COLORS.md); xl inputs made taller still (py-3, 48px) and the selected input's border in primary (sky-400, COLORS.md), like the new task popup. -->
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
        <!-- py-3 brings the xl button to 48px, the inputs' height. Soft primary from COLORS.md (sky-400), like the + button and Create: the classes replace Nuxt UI's neutral color in each state. -->
        <UButton
          type="submit"
          label="Save"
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
