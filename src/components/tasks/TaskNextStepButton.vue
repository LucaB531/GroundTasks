<script setup>
import { computed } from 'vue'
import { useTasksStore } from '../../stores/tasks'
import { TASK_STATUSES } from '../../constants/taskStatuses'
import { nextStep } from '../../utils/taskProgress'

// Big round button showing the next step's name; records the current time
// for that step. Disabled once the flow is finished (a check and "Done") and
// for a cancelled task.
const props = defineProps({
  task: { type: Object, required: true },
})

const tasksStore = useTasksStore()

const next = computed(() => nextStep(props.task))
const canAdvance = computed(() => props.task.status === TASK_STATUSES.ACTIVE && next.value !== null)
</script>

<template>
  <!-- Centres the round button on its own row. -->
  <div class="flex justify-center">
    <!-- Round: rounded-full + a fixed size; flex-col puts the icon above the name. -->
    <UButton
      :label="next?.label ?? 'Done'"
      :icon="next ? 'i-lucide-arrow-right' : 'i-lucide-check'"
      variant="soft"
      :disabled="!canAdvance"
      loading-auto
      class="size-40 flex-col justify-center rounded-full text-lg"
      :ui="{ leadingIcon: 'size-12' }"
      @click="tasksStore.advanceStep(task.id)"
    />
  </div>
</template>
