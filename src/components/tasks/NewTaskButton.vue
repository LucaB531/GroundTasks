<script setup>
import { ref } from 'vue'
import SpeedDial from '../common/SpeedDial.vue'
import { TASK_TYPES, TASK_TYPE_ICON, TASK_TYPE_LABEL } from '../../constants/taskTypes'
import NewTaskModal from './NewTaskModal.vue'

// + button in the Tasks view's top bar (a SpeedDial in the right corner):
// a ghost + with "New" beside it. It opens two ghost buttons, Arrival (teal) first, then Departure
// (orange), each with its icon in its color. Tapping one opens the new task
// popup for that type (NewTaskModal).

// The type of the popup, and whether it's open.
const modalType = ref(TASK_TYPES.ARRIVAL)
const modalOpen = ref(false)

const items = [
  {
    key: TASK_TYPES.ARRIVAL,
    // Ghost teal from COLORS.md (teal-500), like an arrival card's header line.
    class: 'text-teal-500 hover:bg-teal-500/10 active:bg-teal-500/10',
  },
  {
    key: TASK_TYPES.DEPARTURE,
    // Ghost orange from COLORS.md (amber-500), like a departure card's header line.
    class: 'text-amber-500 hover:bg-amber-500/10 active:bg-amber-500/10',
  },
].map((item) => ({
  ...item,
  text: TASK_TYPE_LABEL[item.key],
  label: `New ${TASK_TYPE_LABEL[item.key].toLowerCase()}`,
  icon: TASK_TYPE_ICON[item.key],
}))

function choose(type) {
  modalType.value = type
  modalOpen.value = true
}
</script>

<template>
  <!-- A 72px circle (size-18, rounded-full): a size-10 icon (bigger than the menu's), no text. The top bar keeps the menu centred beside it. Outlined in primary from COLORS.md (sky-400), the + in Nuxt UI's usual text color like the menu icon; the + turns 45° into the X, outlined in Nuxt UI's neutral grey. -->
  <!-- mr-2 moves it 8px in from the page's right edge, mirroring the menu button. -->
  <SpeedDial
    class="mr-2"
    icon="i-lucide-plus"
    label="New task"
    :items="items"
    side="right"
    rotate
    variant="outline"
    trigger-class="size-18 p-0 rounded-full justify-center"
    trigger-color="ring-sky-400 hover:bg-sky-400/10 active:bg-sky-400/10"
    :trigger-ui="{ leadingIcon: 'size-10' }"
    @select="choose"
  />
  <NewTaskModal v-model:open="modalOpen" :type="modalType" />
</template>
