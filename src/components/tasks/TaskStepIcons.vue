<script setup>
import { computed } from 'vue'
import { TASK_STEPS } from '../../constants/taskSteps'

// Row of small step icons just above the task card's progress bar: one per
// step after Assigned, in the task type's order, each centered over its
// section of the bar.
// - Departure: En Route (truck), On stand (parking sign), Load start
//   (luggage), Load complete (package with a check), Task complete (flag).
// - Arrival: On stand, Unload start, Unload complete (same icons as the
//   departure's), On belt (baggage claim), Task complete (flag).
// Steps reached so far take `reachedClass` (the card's progress color), bright
// white without one; the others are dimmed.
const props = defineProps({
  task: { type: Object, required: true },
  // The bar's value: the last recorded step's place in the flow.
  progress: { type: Number, required: true },
  // Text color class for the reached steps, e.g. 'text-purple-600'.
  reachedClass: { type: String, default: undefined },
})

const STEP_ICON = {
  taken: 'i-lucide-truck',
  onStand: 'i-lucide-square-parking',
  workStart: 'i-lucide-luggage',
  workComplete: 'i-lucide-package-check',
  onBelt: 'i-lucide-baggage-claim',
  available: 'i-lucide-flag',
}

// The type's steps without Assigned (the bar's empty start), each with its
// place in the flow (1, 2…) and whether it's been reached.
const icons = computed(() =>
  TASK_STEPS[props.task.type].slice(1).map((step, index) => ({
    key: step.key,
    icon: STEP_ICON[step.key],
    reached: props.progress >= index + 1,
  })),
)
</script>

<template>
  <!-- One column per step, so each icon sits over its section of the bar. -->
  <div class="grid" :style="{ gridTemplateColumns: `repeat(${icons.length}, minmax(0, 1fr))` }">
    <div v-for="step in icons" :key="step.key" class="flex justify-center">
      <UIcon :name="step.icon" class="size-4" :class="step.reached ? (reachedClass ?? 'text-highlighted') : 'text-dimmed'" />
    </div>
  </div>
</template>
