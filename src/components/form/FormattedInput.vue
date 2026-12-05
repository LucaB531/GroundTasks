<script setup>
import { useTemplateRef } from 'vue'

// UInput that cleans up its value as it is typed, using `format`.
// The cleaned value is also written back to the field: otherwise a rejected
// character that leaves the value unchanged would stay visible.
const model = defineModel({ type: String, default: '' })
const props = defineProps({
  format: { type: Function, required: true },
})

const input = useTemplateRef('input')

function onUpdate(raw) {
  const value = props.format(raw)
  model.value = value
  const el = input.value?.inputRef
  if (el && el.value !== value) el.value = value
}
</script>

<template>
  <UInput ref="input" :model-value="model" @update:model-value="onUpdate" />
</template>
