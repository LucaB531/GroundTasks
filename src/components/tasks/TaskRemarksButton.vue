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
  <!-- Near the top of the screen instead of the middle (clear of the notch), like the task popups, so the phone keyboard doesn't cover it. -->
  <UModal
    v-model:open="open"
    title="Remarks"
    :ui="{ content: 'top-[max(1rem,env(safe-area-inset-top))] translate-y-0' }"
    @update:open="(value) => value && fill()"
  >
    <UButton icon="i-lucide-message-square-text" :label="label" variant="ghost" color="neutral" :ui="ui" />
    <template #body>
      <form class="space-y-4" @submit.prevent="save">
        <!-- The text box's border in primary (sky-400, COLORS.md) while typing, like the task popups' inputs. -->
        <UTextarea
          v-model="remarks"
          :rows="4"
          autoresize
          placeholder="Remarks"
          :ui="{ base: 'focus-visible:ring-sky-400 outline-sky-400/25' }"
          class="w-full"
        />
        <!-- Same as the task popups' Create and Save: xl made 48px tall by py-3, soft primary from COLORS.md (sky-400); the classes replace Nuxt UI's neutral color in each state. -->
        <UButton
          type="submit"
          label="Save"
          variant="soft"
          size="xl"
          block
          loading-auto
          class="py-3 bg-sky-400/10 text-sky-400 outline-sky-400/25 hover:bg-sky-400/15 active:bg-sky-400/15 disabled:bg-sky-400/10 aria-disabled:bg-sky-400/10"
        />
      </form>
    </template>
  </UModal>
</template>
