<script setup>
import { computed } from 'vue'
import { TASK_TYPES } from '../../constants/taskTypes'

// Row of small step icons just above the task card's progress bar, one per
// fifth of the bar (its 0-5 scale), each centered over its section:
// En route (truck), On stand (parking sign), Load/Unload start (luggage),
// Load/Unload complete (package with a check), Task complete (flag).
// Steps reached so far are green, like the bar's fill; the others dimmed. An arrival has no
// En route, so that spot stays empty to keep the others in line with the bar.
const props = defineProps({
  task: { type: Object, required: true },
  // The bar's value, 0 to 5.
  progress: { type: Number, required: true },
})

const STEP_ICONS = [
  { key: 'taken', icon: 'i-lucide-truck', value: 1 },
  { key: 'onStand', icon: 'i-lucide-square-parking', value: 2 },
  { key: 'workStart', icon: 'i-lucide-luggage', value: 3 },
  { key: 'workComplete', icon: 'i-lucide-package-check', value: 4 },
  { key: 'available', icon: 'i-lucide-flag', value: 5 },
]

const icons = computed(() =>
  STEP_ICONS.map((step) => ({
    ...step,
    hidden: step.key === 'taken' && props.task.type === TASK_TYPES.ARRIVAL,
    reached: props.progress >= step.value,
  })),
)
</script>

<template>
  <div class="grid grid-cols-5">
    <div v-for="step in icons" :key="step.key" class="flex justify-center">
      <UIcon
        :name="step.icon"
        class="size-4"
        :class="[step.reached ? 'text-primary' : 'text-dimmed', { invisible: step.hidden }]"
      />
    </div>
  </div>
</template>
